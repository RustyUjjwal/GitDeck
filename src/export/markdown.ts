import {
  formatLastUpdatedLabel,
  formatSocialLinks,
  getOrderedCardFilenames,
  isCardVisible,
} from '../config/defaults';
import { TEMPLATE_REGISTRY } from '../config/templates';
import { MixtapeConfig } from '../types/studio';

function renderFooterLinkButtons(folder: string, config: MixtapeConfig): string {
  return formatSocialLinks(config)
    .map(
      (link) =>
        `<a href="${link.href}"><img src="./${folder}/${link.filename}" alt="${link.label}" height="36" /></a>`
    )
    .join('&nbsp;&nbsp;');
}

function renderStackedCards(
  folder: string,
  config: MixtapeConfig,
  entries: { file: string; alt: string }[]
): string {
  const visible = entries.filter((entry) => isCardVisible(config, entry.file));
  if (visible.length === 0) return '';
  return `<p align="center">\n${visible
    .map((entry) => `  <img src="./${folder}/${entry.file}" alt="${entry.alt}" width="100%" />`)
    .join('<br /><br />\n')}\n</p>`;
}

function appendLastUpdatedFooter(sections: string[], config: MixtapeConfig): void {
  if (config.workflow?.showLastUpdated) {
    sections.push(
      `<p align="center">\n  <sub>Auto-updated via GitHub Actions · Last synced ${formatLastUpdatedLabel(config)}</sub>\n</p>`
    );
  }
}

export function computeActiveDays(config: MixtapeConfig): number {
  return Math.min(
    365,
    Math.max(
      config.currentStreak,
      config.weeklyBars.reduce(
        (acc, w) => acc + Math.min(7, w > 0 ? Math.max(1, Math.round(w / 2)) : 0),
        0
      )
    )
  );
}

export function generateReadmeMarkdown(config: MixtapeConfig): string {
  const username = config.username.trim() || 'username';
  const def = TEMPLATE_REGISTRY[config.templateId];
  const { folder } = def;
  const footerLinks = renderFooterLinkButtons(folder, config);
  const defaultFiles = Object.keys(def.svgMeta);
  const orderedFiles = getOrderedCardFilenames(config, defaultFiles);

  if (config.templateId === 'signal') {
    const focusLangs = config.genres
      .slice(0, 3)
      .map((g) => `\`${g.name}\``)
      .join(' · ');
    const allTools = config.genres.map((g) => g.name).join(' · ');
    const activeDays = computeActiveDays(config);
    const repoCells = config.tracks
      .slice(0, 4)
      .map((t) => {
        const repoUrl = t.url || `https://github.com/${username}/${t.name}`;
        return `    <td valign="top" width="25%">\n      <a href="${repoUrl}"><strong>${t.name}</strong></a><br /><br />\n      ${t.description}<br /><br />\n      <sub>${t.language} · ★ ${t.stars.toLocaleString()}</sub>\n    </td>`;
      })
      .join('\n');
    const roleLoc = [
      config.role.trim() ? `<strong>${config.role.trim()}</strong>` : null,
      config.location.trim() || null,
    ]
      .filter(Boolean)
      .join(' · ');

    const sections: string[] = [
      `<p align="center">\n  <sub>LIVING IDENTITY · ${username.toUpperCase()} · LIVE</sub>\n</p>`,
    ];

    const projectCardFiles = ['signal-constellation.svg', 'signal-sequence.svg'];
    const visibleProjectFiles = orderedFiles.filter(
      (file) => projectCardFiles.includes(file) && isCardVisible(config, file)
    );
    const firstVisibleProject = visibleProjectFiles[0];
    const lastVisibleProject = visibleProjectFiles[visibleProjectFiles.length - 1];

    let renderedIntroIdentity = false;
    const pushIntroIdentity = () => {
      if (renderedIntroIdentity) return;
      renderedIntroIdentity = true;
      sections.push(
        `<p align="center">\n  ${roleLoc}<br /><br />\n  ${config.bio}<br /><br />\n  ${footerLinks}\n</p>`,
        `<p align="center">✦ ──────────────────────── ✦</p>`,
        `## Identity, with signal`,
        `<table>\n  <tr>\n    <td valign="top" width="54%">\n      ${config.bio}<br /><br />\n      <strong>Focus:</strong> ${focusLangs}<br /><br />\n      <sub>Thoughtful collaboration, ambitious products, and useful open source.</sub>\n    </td>\n    <td valign="top" width="46%">\n      <code>LIVE SIGNAL</code><br /><br />\n      <strong>${config.repoCount.toLocaleString()}</strong> repos<br />\n      <strong>${config.totalStars.toLocaleString()}</strong> stars<br />\n      <strong>${config.totalContributions.toLocaleString()}</strong> contributions<br />\n      <strong>${config.followers.toLocaleString()}</strong> followers\n    </td>\n  </tr>\n</table>`
      );
    };

    for (const file of orderedFiles) {
      if (!isCardVisible(config, file)) {
        if (file === 'signal-hero.svg') {
          pushIntroIdentity();
        }
        continue;
      }

      if (file === 'signal-hero.svg') {
        sections.push(
          `<p align="center">\n  <img src="./signal/signal-hero.svg" alt="${config.displayName} Living Identity" width="100%" />\n</p>`
        );
        pushIntroIdentity();
      } else if (file === 'signal-focus.svg') {
        sections.push(
          `<p align="center">✦ ──────────────────────── ✦</p>`,
          `## What moves the work`,
          `<p align="center">\n  <img src="./signal/signal-focus.svg" alt="Current Focus — Ideas taking shape" width="100%" /><br /><br />\n  <sub>Positioning is useful when the proof is close behind it.</sub>\n</p>`
        );
      } else if (file === 'signal-spectrum.svg') {
        sections.push(
          `<p align="center">✦ ──────────────────────── ✦</p>`,
          `## The tools behind the signal`,
          `<p align="center">\n  <img src="./signal/signal-spectrum.svg" alt="Technology Spectrum" width="100%" /><br /><br />\n  <sub>${allTools} · chosen for the work, not the trend</sub>\n</p>`
        );
      } else if (file === 'signal-constellation.svg' || file === 'signal-sequence.svg') {
        const alt =
          file === 'signal-constellation.svg' ? 'Project Constellation' : 'Project Launch Sequence';
        if (file === firstVisibleProject) {
          sections.push(
            `<p align="center">✦ ──────────────────────── ✦</p>`,
            `## Built, shipped, shared`
          );
        }
        sections.push(
          `<p align="center">\n  <img src="./signal/${file}" alt="${alt}" width="100%" />\n</p>`
        );
        if (file === lastVisibleProject) {
          sections.push(`<table>\n  <tr>\n${repoCells}\n  </tr>\n</table>`);
        }
      } else if (file === 'signal-momentum.svg') {
        sections.push(
          `<p align="center">✦ ──────────────────────── ✦</p>`,
          `## Momentum, made visible`,
          `<p align="center">\n  <img src="./signal/signal-momentum.svg" alt="Profile Signal — Momentum" width="100%" />\n</p>`
        );
      } else if (file === 'signal-energy.svg') {
        sections.push(
          `<p align="center">✦ ──────────────────────── ✦</p>`,
          `## The trail behind the work`,
          `<p align="center">\n  <img src="./signal/signal-energy.svg" alt="Contribution Energy" width="100%" /><br /><br />\n  <sub>${config.currentStreak} day current streak · ${activeDays} active days</sub>\n</p>`
        );
      } else if (file === 'signal-channel.svg') {
        sections.push(
          `<p align="center">✦ ──────────────────────── ✦</p>`,
          `<p align="center">\n  <sub>KEEP THE SIGNAL MOVING</sub>\n</p>`,
          `<h2 align="center">Make something worth noticing</h2>`,
          `<p align="center">\n  I like working with people who care about craft, context, and shipping the useful version.\n</p>`,
          `<p align="center">\n  <img src="./signal/signal-channel.svg" alt="Open Channel — Build the next chapter" width="100%" />\n</p>`
        );
      }
    }

    pushIntroIdentity();

    sections.push(
      `<p align="center">\n  ${footerLinks}<br /><br />\n  <sub>${config.displayName} · Living Identity</sub>\n</p>`
    );
    appendLastUpdatedFooter(sections, config);

    return `${sections.join('\n\n')}\n`;
  }

  if (config.templateId === 'galaxy') {
    const sections: string[] = [
      `<h1 align="center">${config.displayName}</h1>`,
      `<p align="center">${config.bio}</p>`,
    ];

    let renderedStats = false;
    const pushStatsLine = () => {
      if (renderedStats) return;
      renderedStats = true;
      sections.push(
        `<p align="center">\n  <strong>${config.repoCount.toLocaleString()}</strong> public repositories, <strong>${config.totalStars.toLocaleString()}</strong> stars, <strong>${config.totalContributions.toLocaleString()}</strong> contributions in the last year, a longest streak of <strong>${config.longestStreak}</strong> days and <strong>${config.followers.toLocaleString()}</strong> followers.\n</p>`
      );
    };

    for (const file of orderedFiles) {
      if (!isCardVisible(config, file)) {
        if (file === 'galaxy-hero.svg') pushStatsLine();
        continue;
      }
      if (file === 'galaxy-hero.svg') {
        sections.push(
          `<p align="center">\n  <img src="./galaxy/galaxy-hero.svg" alt="${config.displayName} Repo Galaxy" width="100%" />\n</p>`
        );
        pushStatsLine();
      } else if (file === 'galaxy-projects.svg') {
        sections.push(
          `## Brightest stars`,
          `<p align="center">\n  <img src="./galaxy/galaxy-projects.svg" alt="Brightest Stars — Projects List" width="100%" />\n</p>`
        );
      } else if (file === 'galaxy-elements.svg') {
        sections.push(
          `## Elements`,
          `<p align="center">\n  <img src="./galaxy/galaxy-elements.svg" alt="Elements — Language Stack" width="100%" />\n</p>`
        );
      } else if (file === 'galaxy-transmission.svg') {
        sections.push(
          `## Transmission`,
          `<p align="center">\n  <img src="./galaxy/galaxy-transmission.svg" alt="Transmission" width="100%" />\n</p>`
        );
      }
    }

    pushStatsLine();

    sections.push(
      `<p align="center">\n  ${footerLinks}<br /><br />\n  <sub>${config.displayName} · Repo galaxy</sub>\n</p>`
    );
    appendLastUpdatedFooter(sections, config);

    return `${sections.join('\n\n')}\n`;
  }

  // Unified stacked-card layout for all other 21 themes.
  const defaultHeroFile = defaultFiles[0];
  const heroCaption = def.heroCaption ? def.heroCaption(config) : '';
  const footerCaption = def.footerCaption ? def.footerCaption(config) : '';
  const sections: string[] = [];

  if (heroCaption) {
    let buffer: { file: string; alt: string }[] = [];
    const flushBuffer = () => {
      if (buffer.length === 0) return;
      const block = renderStackedCards(folder, config, buffer);
      if (block) sections.push(block);
      buffer = [];
    };

    for (const file of orderedFiles) {
      if (!isCardVisible(config, file)) continue;
      if (file === defaultHeroFile) {
        flushBuffer();
        sections.push(
          `<p align="center">\n  <img src="./${folder}/${file}" alt="${config.displayName} ${def.svgMeta[file]?.title || def.label}" width="100%" />\n</p>`
        );
        sections.push(`<p align="left">\n  <sub>${heroCaption}</sub>\n</p>`);
      } else {
        buffer.push({
          file,
          alt: def.svgMeta[file]?.title || file,
        });
      }
    }
    flushBuffer();
  } else {
    const allBlock = renderStackedCards(
      folder,
      config,
      orderedFiles.map((file) => ({
        file,
        alt:
          file === defaultHeroFile
            ? `${config.displayName} ${def.svgMeta[file]?.title || def.label}`
            : def.svgMeta[file]?.title || file,
      }))
    );
    if (allBlock) sections.push(allBlock);
  }

  const footerBlock = footerCaption
    ? `<p align="center">\n  ${footerLinks}<br /><br />\n  <sub>${footerCaption}</sub>\n</p>`
    : `<p align="center">\n  ${footerLinks}\n</p>`;

  sections.push(footerBlock);
  appendLastUpdatedFooter(sections, config);

  return `${sections.join('\n\n')}\n`;
}

