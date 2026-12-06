import fs from 'node:fs';
import path from 'node:path';
import { fetchAvatarAsDataUri } from '../server/github/avatar';
import { parseGitHubContributionsHtml } from '../server/github/contributions';
import { resolveAdaptiveConfigs } from '../src/config/adaptiveTheme';
import {
  formatSocialLinks,
  isCardVisible,
  sanitizeConfig,
} from '../src/config/defaults';
import { TEMPLATE_REGISTRY } from '../src/config/templates';
import { generateReadmeMarkdown } from '../src/export/markdown';
import {
  generateActiveTemplateSvgs,
  generateThemeLinkButtons,
} from '../src/templates';
import { MixtapeConfig, TrackItem } from '../src/types/studio';

const GITHUB_USERNAME_RE = /^[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,37}[a-zA-Z0-9])?$/;

const LANGUAGE_COLORS: Record<string, string> = {
  TypeScript: '#3178c6',
  JavaScript: '#f1e05a',
  MATLAB: '#e16737',
  CSS: '#563d7c',
  HTML: '#e34c26',
  Java: '#b07219',
  Python: '#3572a5',
  Rust: '#dea584',
  Go: '#00add8',
  'C++': '#f34b7d',
  C: '#555555',
  'C#': '#178600',
  Swift: '#f05138',
  Kotlin: '#a97bff',
  Ruby: '#701516',
  PHP: '#4f5d95',
  Shell: '#89e051',
  Dart: '#00b4ab',
  Vue: '#41b883',
  Svelte: '#ff3e00',
  SCSS: '#c6538c',
  Jupyter: '#da5b0b',
  'Jupyter Notebook': '#da5b0b',
};

interface GitHubUserResponse {
  login: string;
  avatar_url?: string;
  followers: number;
  public_repos: number;
  created_at: string;
}

interface GitHubRepoResponse {
  name: string;
  description?: string | null;
  stargazers_count: number;
  language?: string | null;
  fork: boolean;
  html_url: string;
  pushed_at?: string;
  size?: number;
}

interface GitHubEventResponse {
  type?: string;
  repo?: { name?: string };
  payload?: {
    commits?: Array<{ message?: string }>;
    pull_request?: { title?: string };
  };
}

interface GraphQLPinnedRepoNode {
  name?: string;
  description?: string | null;
  stargazerCount?: number;
  url?: string;
  primaryLanguage?: {
    name?: string | null;
    color?: string | null;
  } | null;
}

interface GraphQLContributionDay {
  contributionCount: number;
  date: string;
}

interface GraphQLStatsResult {
  avatarUrl?: string;
  followers?: number;
  pullRequests?: number;
  contributions?: {
    totalContributions: number;
    currentStreak: number;
    longestStreak: number;
    weeklyBars: number[];
  };
  pinnedRepos: TrackItem[];
}

function computeStreaksFromDays(days: GraphQLContributionDay[]): {
  currentStreak: number;
  longestStreak: number;
} {
  let longest = 0;
  let running = 0;
  for (const day of days) {
    if (day.contributionCount > 0) {
      running += 1;
      if (running > longest) longest = running;
    } else {
      running = 0;
    }
  }

  let current = 0;
  const lastIdx = days.length - 1;
  // Allow today to still be 0 without breaking yesterday's active streak
  let idx = lastIdx;
  if (idx >= 0 && days[idx].contributionCount === 0) {
    idx -= 1;
  }
  while (idx >= 0 && days[idx].contributionCount > 0) {
    current += 1;
    idx -= 1;
  }

  return { currentStreak: current, longestStreak: longest };
}

async function fetchGitHubGraphQL(
  username: string,
  token: string
): Promise<GraphQLStatsResult | null> {
  const query = `
    query ($login: String!) {
      user(login: $login) {
        avatarUrl
        followers { totalCount }
        pullRequests(states: [OPEN, MERGED, CLOSED]) { totalCount }
        contributionsCollection {
          contributionCalendar {
            totalContributions
            weeks {
              contributionDays {
                contributionCount
                date
              }
            }
          }
        }
        pinnedItems(first: 6, types: REPOSITORY) {
          nodes {
            ... on Repository {
              name
              description
              stargazerCount
              url
              primaryLanguage {
                name
                color
              }
            }
          }
        }
      }
    }
  `;

  try {
    const res = await fetch('https://api.github.com/graphql', {
      method: 'POST',
      headers: {
        Accept: 'application/vnd.github+json',
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
        'User-Agent': 'gitdeck-action',
      },
      body: JSON.stringify({ query, variables: { login: username } }),
    });

    if (!res.ok) {
      return null;
    }

    const json = (await res.json()) as {
      data?: {
        user?: {
          avatarUrl?: string;
          followers?: { totalCount?: number };
          pullRequests?: { totalCount?: number };
          contributionsCollection?: {
            contributionCalendar?: {
              totalContributions?: number;
              weeks?: Array<{ contributionDays?: GraphQLContributionDay[] }>;
            };
          };
          pinnedItems?: { nodes?: Array<GraphQLPinnedRepoNode | null> };
        } | null;
      };
    };

    const gqlUser = json?.data?.user;
    if (!gqlUser) return null;

    const weeks = gqlUser.contributionsCollection?.contributionCalendar?.weeks ?? [];
    const allDays: GraphQLContributionDay[] = [];
    const rawWeeklyTotals: number[] = [];
    for (const week of weeks) {
      const days = week.contributionDays ?? [];
      let weekTotal = 0;
      for (const day of days) {
        allDays.push(day);
        weekTotal += day.contributionCount || 0;
      }
      rawWeeklyTotals.push(weekTotal);
    }

    const paddedWeeks =
      rawWeeklyTotals.length >= 52
        ? rawWeeklyTotals.slice(rawWeeklyTotals.length - 52)
        : [...new Array(52 - rawWeeklyTotals.length).fill(0), ...rawWeeklyTotals];

    const streaks = computeStreaksFromDays(allDays);
    const totalContributions =
      gqlUser.contributionsCollection?.contributionCalendar?.totalContributions ?? 0;

    const pinnedNodes = (gqlUser.pinnedItems?.nodes ?? []).filter(
      (n): n is GraphQLPinnedRepoNode => Boolean(n && n.name)
    );
    const pinnedRepos: TrackItem[] = pinnedNodes.map((node, idx) => {
      const lang = node.primaryLanguage?.name || 'Other';
      return {
        id: `track-pin-${idx + 1}`,
        name: node.name || 'repo',
        description: node.description || `${lang} repository by @${username}`,
        stars: node.stargazerCount || 0,
        language: lang,
        languageColor: node.primaryLanguage?.color || LANGUAGE_COLORS[lang] || '#8b949e',
        url: node.url || `https://github.com/${username}/${node.name}`,
      };
    });

    return {
      avatarUrl: gqlUser.avatarUrl,
      followers: gqlUser.followers?.totalCount,
      pullRequests: gqlUser.pullRequests?.totalCount,
      contributions:
        allDays.length > 0
          ? {
              totalContributions,
              currentStreak: streaks.currentStreak,
              longestStreak: streaks.longestStreak,
              weeklyBars: paddedWeeks,
            }
          : undefined,
      pinnedRepos,
    };
  } catch {
    return null;
  }
}

function applyThemeRotation(config: MixtapeConfig): MixtapeConfig {
  const wf = config.workflow;
  if (!wf.rotateThemes || !Array.isArray(wf.rotationPool) || wf.rotationPool.length < 2) {
    return config;
  }
  const idx = wf.rotationPool.indexOf(config.templateId);
  const nextTemplateId =
    idx >= 0
      ? wf.rotationPool[(idx + 1) % wf.rotationPool.length]
      : wf.rotationPool[0];
  return {
    ...config,
    templateId: nextTemplateId,
  };
}

async function refreshConfigFromGitHub(config: MixtapeConfig): Promise<MixtapeConfig> {
  const rawUsername = (config.username || process.env.GITHUB_REPOSITORY_OWNER || '').trim();
  if (!GITHUB_USERNAME_RE.test(rawUsername)) {
    throw new Error(`Invalid GitHub username "${rawUsername}" in studio-config.json.`);
  }

  const token = (process.env.GH_STATS_TOKEN || process.env.GITHUB_TOKEN || '').trim();
  const headers: Record<string, string> = {
    Accept: 'application/vnd.github+json',
    'User-Agent': 'gitdeck-action',
  };
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const wf = config.workflow;
  const encoded = encodeURIComponent(rawUsername);

  const [userRes, reposRes, contribRes, eventsRes, gqlData] = await Promise.all([
    fetch(`https://api.github.com/users/${encoded}`, { headers }),
    fetch(`https://api.github.com/users/${encoded}/repos?sort=updated&per_page=100&type=owner`, {
      headers,
    }),
    fetch(`https://github.com/users/${encoded}/contributions`, {
      headers: { 'User-Agent': 'gitdeck-action' },
    }).catch(() => null),
    fetch(`https://api.github.com/users/${encoded}/events/public?per_page=30`, {
      headers,
    }).catch(() => null),
    wf.useGraphQL && token ? fetchGitHubGraphQL(rawUsername, token) : Promise.resolve(null),
  ]);

  if (!userRes.ok) {
    throw new Error(`GitHub user request failed (${userRes.status} ${userRes.statusText}).`);
  }

  const user = (await userRes.json()) as GitHubUserResponse;
  const rawRepos = reposRes.ok ? ((await reposRes.json()) as GitHubRepoResponse[]) : [];
  const ownRepos = rawRepos.filter(
    (r) => !r.fork && r.name.toLowerCase() !== user.login.toLowerCase()
  );
  const sourceRepos = ownRepos.length > 0 ? ownRepos : rawRepos;
  const totalStars = rawRepos.reduce((sum, r) => sum + (r.stargazers_count || 0), 0);

  const sortedRepos = [...sourceRepos].sort((a, b) => {
    if (b.stargazers_count !== a.stargazers_count) {
      return b.stargazers_count - a.stargazers_count;
    }
    return (b.pushed_at || '').localeCompare(a.pushed_at || '');
  });

  const topTracks: TrackItem[] = sortedRepos.slice(0, 8).map((r, idx) => ({
    id: `track-${idx + 1}`,
    name: r.name,
    description: r.description || `${r.language || 'Code'} repository by @${user.login}`,
    stars: r.stargazers_count || 0,
    language: r.language || 'Other',
    languageColor: LANGUAGE_COLORS[r.language || ''] || '#8b949e',
    url: r.html_url,
  }));

  let liveTracks: TrackItem[] = topTracks;
  if (wf.usePinnedRepos && gqlData && gqlData.pinnedRepos.length > 0) {
    const seen = new Set(gqlData.pinnedRepos.map((t) => t.name.toLowerCase()));
    const combined: TrackItem[] = [...gqlData.pinnedRepos];
    for (const track of topTracks) {
      if (combined.length >= 8) break;
      if (!seen.has(track.name.toLowerCase())) {
        seen.add(track.name.toLowerCase());
        combined.push(track);
      }
    }
    liveTracks = combined.map((t, idx) => ({ ...t, id: `track-${idx + 1}` }));
  }

  const repoStarLookup = new Map<string, number>();
  for (const r of rawRepos) {
    repoStarLookup.set(r.name.toLowerCase(), r.stargazers_count || 0);
  }
  if (gqlData) {
    for (const p of gqlData.pinnedRepos) {
      repoStarLookup.set(p.name.toLowerCase(), p.stars);
    }
  }

  const langWeights = new Map<string, number>();
  for (const r of sourceRepos) {
    if (!r.language) continue;
    const weight = Math.max(1, Math.round(Math.sqrt(Math.max(1, r.size || 1))));
    langWeights.set(r.language, (langWeights.get(r.language) || 0) + weight);
  }
  const sortedLangs = [...langWeights.entries()].sort((a, b) => b[1] - a[1]).slice(0, 5);
  const totalLangWeight = sortedLangs.reduce((s, [, w]) => s + w, 0) || 1;
  const liveGenres = sortedLangs.map(([name, w]) => ({
    name,
    percent: Math.max(1, Math.round((w / totalLangWeight) * 100)),
    color: LANGUAGE_COLORS[name] || '#64748b',
  }));

  let contributions = {
    totalContributions: config.totalContributions,
    currentStreak: config.currentStreak,
    longestStreak: config.longestStreak,
    weeklyBars: config.weeklyBars,
  };

  if (gqlData?.contributions) {
    contributions = gqlData.contributions;
  } else if (contribRes && contribRes.ok) {
    const html = await contribRes.text();
    const parsed = parseGitHubContributionsHtml(html);
    if (parsed.totalContributions > 0 || parsed.weeklyBars.some((v) => v > 0)) {
      contributions = parsed;
    }
  }

  const recentCommits: string[] = [];
  let prEventCount = 0;
  if (eventsRes && eventsRes.ok) {
    try {
      const events = (await eventsRes.json()) as GitHubEventResponse[];
      if (Array.isArray(events)) {
        for (const ev of events) {
          const fullRepo = ev.repo?.name || '';
          const shortRepo = fullRepo.includes('/')
            ? fullRepo.split('/').pop() || fullRepo
            : fullRepo;
          if (ev.type === 'PushEvent' && Array.isArray(ev.payload?.commits)) {
            for (const c of ev.payload.commits) {
              const firstLine = (c.message || '').split('\n')[0].trim();
              if (!firstLine) continue;
              const entry = shortRepo ? `${shortRepo}: ${firstLine}` : firstLine;
              if (!recentCommits.includes(entry)) {
                recentCommits.push(entry);
              }
              if (recentCommits.length >= 10) break;
            }
          } else if (ev.type === 'PullRequestEvent') {
            prEventCount += 1;
            const title = (ev.payload?.pull_request?.title || '').trim();
            if (title && recentCommits.length < 10) {
              const entry = shortRepo ? `${shortRepo}: pr: ${title}` : `pr: ${title}`;
              if (!recentCommits.includes(entry)) {
                recentCommits.push(entry);
              }
            }
          }
          if (recentCommits.length >= 10) break;
        }
      }
    } catch {
      // Ignore malformed event payloads
    }
  }

  const resolvedPRs =
    typeof gqlData?.pullRequests === 'number'
      ? gqlData.pullRequests
      : prEventCount > 0
        ? Math.max(prEventCount, Math.round(contributions.totalContributions * 0.08))
        : Math.max(config.pullRequests || 0, Math.round(contributions.totalContributions * 0.06));

  const createdYear = new Date(user.created_at).getFullYear();
  const yearsActive = Number.isFinite(createdYear)
    ? Math.max(1, new Date().getFullYear() - createdYear)
    : config.yearsActive;

  let avatarDataUri = config.avatarDataUri;
  if (wf.syncAvatar || !avatarDataUri) {
    const freshAvatar = await fetchAvatarAsDataUri(
      gqlData?.avatarUrl || user.avatar_url || '',
      user.login
    );
    if (freshAvatar) {
      avatarDataUri = freshAvatar;
    }
  }

  const next: MixtapeConfig = {
    ...config,
    username: user.login,
    avatarDataUri,
  };

  if (wf.syncStats) {
    next.followers =
      typeof gqlData?.followers === 'number' ? gqlData.followers : user.followers;
    next.repoCount = user.public_repos;
    next.totalStars = totalStars;
    next.yearsActive = yearsActive;
    next.pullRequests = resolvedPRs;
    next.totalContributions = contributions.totalContributions;
    next.currentStreak = contributions.currentStreak;
    next.longestStreak = contributions.longestStreak;
    next.weeklyBars = contributions.weeklyBars;
  }

  if (wf.syncTracks && liveTracks.length > 0) {
    next.tracks = liveTracks;
    next.nowPlayingIndex = Math.min(next.nowPlayingIndex, Math.max(0, liveTracks.length - 1));
  } else if (wf.syncStats) {
    next.tracks = config.tracks.map((track) => {
      const liveStars = repoStarLookup.get(track.name.toLowerCase());
      return typeof liveStars === 'number' ? { ...track, stars: liveStars } : track;
    });
  }

  if (wf.syncLanguages && liveGenres.length > 0) {
    next.genres = liveGenres;
  }

  if (wf.syncCommits && recentCommits.length > 0) {
    next.recentCommits = recentCommits;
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
  console.error('Failed to update profile README:', err);
  process.exit(1);
});
