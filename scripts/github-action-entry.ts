import fs from 'node:fs';
import path from 'node:path';
import {
  fetchSyncedGitHubProfile,
  GITHUB_USERNAME_RE,
  type SyncedProfilePayload,
  type SyncProfileResult,
} from '../server/github/syncProfile';
import { resolveAdaptiveConfigs } from '../src/config/adaptiveTheme';
import { formatSocialLinks, isCardVisible, sanitizeConfig } from '../src/config/defaults';
import { TEMPLATE_REGISTRY } from '../src/config/templates';
import { generateReadmeMarkdown } from '../src/export/markdown';
import { generateActiveTemplateSvgs, generateThemeLinkButtons } from '../src/templates';
import { MixtapeConfig } from '../src/types/studio';

function applyThemeRotation(config: MixtapeConfig): MixtapeConfig {
  const wf = config.workflow;
  if (!wf.rotateThemes || !Array.isArray(wf.rotationPool) || wf.rotationPool.length < 2) {
    return config;
  }
  const idx = wf.rotationPool.indexOf(config.templateId);
  const nextTemplateId =
    idx >= 0 ? wf.rotationPool[(idx + 1) % wf.rotationPool.length] : wf.rotationPool[0];
  return {
    ...config,
    templateId: nextTemplateId,
  };
}

function formatSyncFailureMessage(username: string, result: SyncProfileResult): string {
  const detail =
    'error' in result.body && typeof result.body.error === 'string'
      ? result.body.error
      : `GitHub sync failed with HTTP ${result.status}.`;

  if (result.status === 429) {
    const retryNote =
      typeof result.retryAfterSeconds === 'number' && result.retryAfterSeconds > 0
        ? ` Retry after ~${Math.max(1, Math.ceil(result.retryAfterSeconds / 60))} min.`
        : '';
    return `GitHub API rate limit reached for @${username} (HTTP 429).${retryNote} ${detail} Add a GH_STATS_TOKEN repository secret to raise API limits. Existing README.md and SVGs were left unchanged.`;
  }

  if (result.status === 403) {
    return `GitHub denied access for @${username} (HTTP 403): ${detail} Check GH_STATS_TOKEN / GITHUB_TOKEN permissions. Existing README.md and SVGs were left unchanged.`;
  }

  if (result.status === 404) {
    return `GitHub user "@${username}" was not found (HTTP 404). Verify "username" in studio-config.json. Existing README.md and SVGs were left unchanged.`;
  }

  if (result.status === 504) {
    return `GitHub API request timed out while syncing @${username} (HTTP 504): ${detail} Existing README.md and SVGs were left unchanged.`;
  }

  return `GitHub sync failed for @${username} (HTTP ${result.status}): ${detail} Existing README.md and SVGs were left unchanged.`;
}

async function refreshConfigFromGitHub(config: MixtapeConfig): Promise<MixtapeConfig> {
  const rawUsername = (config.username || process.env.GITHUB_REPOSITORY_OWNER || '').trim();
  if (!GITHUB_USERNAME_RE.test(rawUsername)) {
    throw new Error(`Invalid GitHub username "${rawUsername}" in studio-config.json.`);
  }

  const statsToken = (process.env.GH_STATS_TOKEN || '').trim();
  const defaultToken = (process.env.GITHUB_TOKEN || '').trim();
  const token = statsToken || defaultToken;
  const wf = config.workflow;

  if (wf.useGraphQL && !statsToken) {
    console.warn(
      'Notice: GH_STATS_TOKEN is not set. Using default GITHUB_TOKEN (public stats only); add a GH_STATS_TOKEN secret with read:user scope to include private contributions.'
    );
  }

  const result = await fetchSyncedGitHubProfile(rawUsername, token, {
    bypassCache: true,
    useGraphQL: wf.useGraphQL,
    includePinnedRepos: wf.usePinnedRepos,
    fetchAvatar: wf.syncAvatar || !config.avatarDataUri,
    userAgent: 'gitdeck-action',
  });

  if (result.status !== 200 || 'error' in result.body) {
    throw new Error(formatSyncFailureMessage(rawUsername, result));
  }

  const synced: SyncedProfilePayload = result.body;
  const repoStars = result.meta?.repoStars ?? {};
  const usedGraphQLPullRequests = Boolean(result.meta?.usedGraphQLPullRequests);

  const next: MixtapeConfig = {
    ...config,
    username: synced.username,
    avatarDataUri: synced.avatarDataUri || config.avatarDataUri,
  };

  if (wf.syncStats) {
    next.followers = synced.followers;
    next.repoCount = synced.repoCount;
    next.totalStars = synced.totalStars;
    next.yearsActive = synced.yearsActive;
    next.pullRequests = usedGraphQLPullRequests
      ? synced.pullRequests
      : Math.max(config.pullRequests || 0, synced.pullRequests);

    if (synced.contributionsAvailable && synced.contributions.available) {
      next.totalContributions = synced.contributions.totalContributions;
      next.currentStreak = synced.contributions.currentStreak;
      next.longestStreak = synced.contributions.longestStreak;
      next.weeklyBars = synced.contributions.weeklyBars;
    } else {
      console.warn(
        `Warning: Exact contribution calendar stats were unavailable for @${synced.username} (source: ${synced.contributionsSource}). Keeping previously saved contribution stats.`
      );
    }
  }

  if (wf.syncTracks && synced.tracks.length > 0) {
    next.tracks = synced.tracks;
    next.nowPlayingIndex = Math.min(next.nowPlayingIndex, Math.max(0, synced.tracks.length - 1));
  } else if (wf.syncStats) {
    next.tracks = config.tracks.map((track) => {
      const liveStars = repoStars[track.name.toLowerCase()];
      return typeof liveStars === 'number' ? { ...track, stars: liveStars } : track;
    });
  }

  if (wf.syncLanguages && synced.genres.length > 0) {
    next.genres = synced.genres;
  }

  if (wf.syncCommits && synced.recentCommits.length > 0) {
    next.recentCommits = synced.recentCommits;
  }

  return next;
}

async function main(): Promise<void> {
  const rootDir = process.cwd();
  const configPath = path.join(rootDir, 'studio-config.json');

  if (!fs.existsSync(configPath)) {
    throw new Error(`Missing studio-config.json at ${configPath}`);
  }

  const raw = JSON.parse(fs.readFileSync(configPath, 'utf8')) as Partial<MixtapeConfig>;
  const initialConfig = sanitizeConfig(raw);
  const skipFetch = process.env.SKIP_GITHUB_FETCH === 'true';

  const syncedConfig = skipFetch
    ? initialConfig
    : await refreshConfigFromGitHub(initialConfig);

  let config = applyThemeRotation(syncedConfig);
  if (config.workflow.showLastUpdated) {
    config = {
      ...config,
      lastUpdatedAt: new Date().toISOString(),
    };
  }

  const template = TEMPLATE_REGISTRY[config.templateId];
  const assetDir = path.join(rootDir, template.folder);
  fs.mkdirSync(assetDir, { recursive: true });

  const writeBundleToDir = (targetDir: string, bundleConfig: MixtapeConfig): number => {
    fs.mkdirSync(targetDir, { recursive: true });
    let count = 0;

    const svgs = generateActiveTemplateSvgs(bundleConfig);
    for (const [filename, content] of Object.entries(svgs)) {
      if (!isCardVisible(bundleConfig, filename)) {
        const hiddenPath = path.join(targetDir, filename);
        if (fs.existsSync(hiddenPath)) {
          fs.unlinkSync(hiddenPath);
        }
        continue;
      }
      fs.writeFileSync(path.join(targetDir, filename), content, 'utf8');
      count += 1;
    }

    const linkButtons = generateThemeLinkButtons(bundleConfig);
    const activeLinkFiles = new Set<string>();
    for (const link of formatSocialLinks(bundleConfig)) {
      const svg = linkButtons[link.filename];
      if (!svg) continue;
      fs.writeFileSync(path.join(targetDir, link.filename), svg, 'utf8');
      count += 1;
      activeLinkFiles.add(link.filename);
    }

    for (const filename of Object.keys(linkButtons)) {
      if (!activeLinkFiles.has(filename)) {
        const stalePath = path.join(targetDir, filename);
        if (fs.existsSync(stalePath)) {
          fs.unlinkSync(stalePath);
        }
      }
    }

    return count;
  };

  let totalWritten = 0;
  if (config.adaptiveColorScheme) {
    const { darkConfig, lightConfig } = resolveAdaptiveConfigs(config);
    totalWritten += writeBundleToDir(path.join(assetDir, 'dark'), darkConfig);
    totalWritten += writeBundleToDir(path.join(assetDir, 'light'), lightConfig);

    // Clean up stale root-level SVGs left over from a previous non-adaptive layout
    for (const entry of fs.readdirSync(assetDir, { withFileTypes: true })) {
      if (entry.isFile() && entry.name.endsWith('.svg')) {
        fs.unlinkSync(path.join(assetDir, entry.name));
      }
    }
  } else {
    totalWritten += writeBundleToDir(assetDir, config);

    // Clean up stale dark/ and light/ folders left over from a previous adaptive layout
    for (const sub of ['dark', 'light']) {
      const subDir = path.join(assetDir, sub);
      if (fs.existsSync(subDir)) {
        fs.rmSync(subDir, { recursive: true, force: true });
      }
    }
  }

  const readme = generateReadmeMarkdown(config);
  fs.writeFileSync(path.join(rootDir, 'README.md'), readme, 'utf8');
  fs.writeFileSync(configPath, `${JSON.stringify(config, null, 2)}\n`, 'utf8');

  console.log(
    `Updated README.md and ${totalWritten} SVG files in ./${template.folder}/ for @${config.username} (theme: ${template.label}${config.adaptiveColorScheme ? ', adaptive dark/light' : ''})`
  );
}

main().catch((err) => {
  const message = err instanceof Error ? err.message : String(err);
  console.error(`Failed to update profile README: ${message}`);
  process.exit(1);
});
