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

export function generateReadmeMarkdown(config: MixtapeConfig): string {
  const def = TEMPLATE_REGISTRY[config.templateId];
  const { folder } = def;
  const footerLinks = renderFooterLinkButtons(folder, config);
  const defaultFiles = Object.keys(def.svgMeta);
  const orderedFiles = getOrderedCardFilenames(config, defaultFiles);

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

