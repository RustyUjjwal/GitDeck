import {
  formatLastUpdatedLabel,
  formatSocialLinks,
  getOrderedCardFilenames,
  isCardVisible,
} from '../config/defaults';
import { TEMPLATE_REGISTRY } from '../config/templates';
import { MixtapeConfig } from '../types/studio';

function renderCardImgTag(
  folder: string,
  file: string,
  alt: string,
  adaptive: boolean
): string {
  if (!adaptive) {
    return `  <img src="./${folder}/${file}" alt="${alt}" width="100%" />`;
  }
  return [
    `  <picture>`,
    `    <source media="(prefers-color-scheme: dark)" srcset="./${folder}/dark/${file}" />`,
    `    <source media="(prefers-color-scheme: light)" srcset="./${folder}/light/${file}" />`,
    `    <img src="./${folder}/dark/${file}" alt="${alt}" width="100%" />`,
    `  </picture>`,
  ].join('\n');
}

function renderFooterLinkButtons(folder: string, config: MixtapeConfig): string {
  const adaptive = Boolean(config.adaptiveColorScheme);
  return formatSocialLinks(config)
    .map((link) => {
      if (!adaptive) {
        return `<a href="${link.href}"><img src="./${folder}/${link.filename}" alt="${link.label}" height="36" /></a>`;
      }
      return `<a href="${link.href}"><picture><source media="(prefers-color-scheme: dark)" srcset="./${folder}/dark/${link.filename}" /><source media="(prefers-color-scheme: light)" srcset="./${folder}/light/${link.filename}" /><img src="./${folder}/dark/${link.filename}" alt="${link.label}" height="36" /></picture></a>`;
    })
    .join('&nbsp;&nbsp;');
}

function renderStackedCards(
  folder: string,
  config: MixtapeConfig,
  entries: { file: string; alt: string }[]
): string {
  const visible = entries.filter((entry) => isCardVisible(config, entry.file));
  if (visible.length === 0) return '';
  const adaptive = Boolean(config.adaptiveColorScheme);
  return `<p align="center">\n${visible
    .map((entry) => renderCardImgTag(folder, entry.file, entry.alt, adaptive))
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
  const adaptive = Boolean(config.adaptiveColorScheme);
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
          `<p align="center">\n${renderCardImgTag(
            folder,
            file,
            `${config.displayName} Repo Galaxy`,
            adaptive
          )}\n</p>`
        );
        pushStatsLine();
      } else if (file === 'galaxy-projects.svg') {
        sections.push(
          `## Brightest stars`,
          `<p align="center">\n${renderCardImgTag(
            folder,
            file,
            'Brightest Stars — Projects List',
            adaptive
          )}\n</p>`
        );
      } else if (file === 'galaxy-elements.svg') {
        sections.push(
          `## Elements`,
          `<p align="center">\n${renderCardImgTag(
            folder,
            file,
            'Elements — Language Stack',
            adaptive
          )}\n</p>`
        );
      } else if (file === 'galaxy-transmission.svg') {
        sections.push(
          `## Transmission`,
          `<p align="center">\n${renderCardImgTag(
            folder,
            file,
            'Transmission',
            adaptive
          )}\n</p>`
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

  // Unified stacked-card layout for all other 22 themes.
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
          `<p align="center">\n${renderCardImgTag(
            folder,
            file,
            `${config.displayName} ${def.svgMeta[file]?.title || def.label}`,
            adaptive
          )}\n</p>`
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
