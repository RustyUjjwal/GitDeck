import {
  formatLastUpdatedLabel,
  formatSocialLinks,
  getOrderedCardFilenames,
  groupCardRows,
  isCardVisible,
} from '../config/defaults';
import { TEMPLATE_REGISTRY } from '../config/templates';
import { getLinkButtonDimensions } from '../templates/shared/linkButtons';
import { MixtapeConfig } from '../types/studio';

function escapeHtml(value: string): string {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function escapeHtmlAttr(value: string): string {
  return escapeHtml(value);
}

function safeLocaleInt(value: unknown): string {
  const n = typeof value === 'number' && Number.isFinite(value) ? Math.max(0, Math.round(value)) : 0;
  return n.toLocaleString();
}

function renderCardImgTag(
  folder: string,
  file: string,
  alt: string,
  adaptive: boolean,
  strategy: 'github-toggle' | 'os-picture',
  width = '100%',
  align?: 'top'
): string {
  const safeAlt = escapeHtmlAttr(alt);
  const extraAttrs = align ? ` align="${align}"` : '';
  if (!adaptive) {
    return `  <img src="./${folder}/${file}" alt="${safeAlt}" width="${width}"${extraAttrs} />`;
  }
  if (strategy === 'github-toggle') {
    return [
      `  <img src="./${folder}/dark/${file}#gh-dark-mode-only" alt="${safeAlt}" width="${width}"${extraAttrs} />`,
      `  <img src="./${folder}/light/${file}#gh-light-mode-only" alt="${safeAlt}" width="${width}"${extraAttrs} />`,
    ].join('\n');
  }
  return [
    `  <picture>`,
    `    <source media="(prefers-color-scheme: dark)" srcset="./${folder}/dark/${file}" />`,
    `    <source media="(prefers-color-scheme: light)" srcset="./${folder}/light/${file}" />`,
    `    <img src="./${folder}/dark/${file}" alt="${safeAlt}" width="${width}"${extraAttrs} />`,
    `  </picture>`,
  ].join('\n');
}

function renderFooterLinkButtons(folder: string, config: MixtapeConfig): string {
  const adaptive = Boolean(config.adaptiveColorScheme);
  return formatSocialLinks(config)
    .map((link) => {
      const href = escapeHtmlAttr(link.href);
      const alt = escapeHtmlAttr(link.label);
      const { width, height } = getLinkButtonDimensions(config.templateId, link.kind);
      if (!adaptive) {
        return `  <a href="${href}"><img src="./${folder}/${link.filename}" alt="${alt}" width="${width}" height="${height}" /></a>`;
      }
      // Avoid nesting <picture> inside <a> — GitHub's HTML sanitizer/relativizer
      // frequently breaks relative <source srcset> inside <a><picture>.
      // Direct <img> tags with GitHub's native mode fragments stay clickable and
      // respect GitHub's own dark/light UI toggle reliably.
      return `  <a href="${href}"><img src="./${folder}/dark/${link.filename}#gh-dark-mode-only" alt="${alt}" width="${width}" height="${height}" /><img src="./${folder}/light/${link.filename}#gh-light-mode-only" alt="${alt}" width="${width}" height="${height}" /></a>`;
    })
    .join('&nbsp;&nbsp;\n');
}

function renderStackedCards(
  folder: string,
  config: MixtapeConfig,
  entries: { file: string; alt: string }[],
  svgMeta: Record<string, { halfWidth?: boolean }>
): string {
  const visible = entries.filter((entry) => isCardVisible(config, entry.file));
  if (visible.length === 0) return '';
  const adaptive = Boolean(config.adaptiveColorScheme);
  const strategy = config.adaptiveColorStrategy ?? 'github-toggle';
  const entryMap = new Map(visible.map((entry) => [entry.file, entry]));
  const rows = groupCardRows(
    visible.map((entry) => entry.file),
    svgMeta
  );
  return `<p align="center">\n${rows
    .map((row) => {
      if (row.length === 2) {
        return row
          .map((file) => {
            const entry = entryMap.get(file)!;
            return renderCardImgTag(folder, entry.file, entry.alt, adaptive, strategy, '49%', 'top');
          })
          .join('\n');
      }
      const entry = entryMap.get(row[0])!;
      return renderCardImgTag(folder, entry.file, entry.alt, adaptive, strategy);
    })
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
  const strategy = config.adaptiveColorStrategy ?? 'github-toggle';
  const footerLinks = renderFooterLinkButtons(folder, config);
  const defaultFiles = Object.keys(def.svgMeta);
  const orderedFiles = getOrderedCardFilenames(config, defaultFiles);

  if (config.templateId === 'galaxy') {
    const sections: string[] = [
      `<h1 align="center">${escapeHtml(config.displayName)}</h1>`,
      `<p align="center">${escapeHtml(config.bio)}</p>`,
    ];

    let renderedStats = false;
    const pushStatsLine = () => {
      if (renderedStats) return;
      renderedStats = true;
      sections.push(
        `<p align="center">\n  <strong>${safeLocaleInt(config.repoCount)}</strong> public repositories, <strong>${safeLocaleInt(config.totalStars)}</strong> stars, <strong>${safeLocaleInt(config.totalContributions)}</strong> contributions in the last year, a longest streak of <strong>${safeLocaleInt(config.longestStreak)}</strong> days and <strong>${safeLocaleInt(config.followers)}</strong> followers.\n</p>`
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
            adaptive,
            strategy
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
            adaptive,
            strategy
          )}\n</p>`
        );
      } else if (file === 'galaxy-elements.svg') {
        sections.push(
          `## Elements`,
          `<p align="center">\n${renderCardImgTag(
            folder,
            file,
            'Elements — Language Stack',
            adaptive,
            strategy
          )}\n</p>`
        );
      } else if (file === 'galaxy-transmission.svg') {
        sections.push(
          `## Transmission`,
          `<p align="center">\n${renderCardImgTag(
            folder,
            file,
            'Transmission',
            adaptive,
            strategy
          )}\n</p>`
        );
      }
    }

    pushStatsLine();

    sections.push(`<p align="center">\n${footerLinks}\n</p>`);
    sections.push(`<p align="center">\n  <sub>${escapeHtml(config.displayName)} · Repo galaxy</sub>\n</p>`);
    appendLastUpdatedFooter(sections, config);

    return `${sections.join('\n\n')}\n`;
  }

  // Unified stacked-card layout for all other 31 themes.
  const defaultHeroFile = defaultFiles[0];
  const heroCaption = def.heroCaption ? def.heroCaption(config) : '';
  const footerCaption = def.footerCaption ? def.footerCaption(config) : '';
  const sections: string[] = [];

  if (heroCaption) {
    let buffer: { file: string; alt: string }[] = [];
    const flushBuffer = () => {
      if (buffer.length === 0) return;
      const block = renderStackedCards(folder, config, buffer, def.svgMeta);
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
            adaptive,
            strategy
          )}\n</p>`
        );
        sections.push(`<p align="left">\n  <sub>${escapeHtml(heroCaption)}</sub>\n</p>`);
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
      })),
      def.svgMeta
    );
    if (allBlock) sections.push(allBlock);
  }

  sections.push(`<p align="center">\n${footerLinks}\n</p>`);
  if (footerCaption) {
    sections.push(`<p align="center">\n  <sub>${escapeHtml(footerCaption)}</sub>\n</p>`);
  }
  appendLastUpdatedFooter(sections, config);

  return `${sections.join('\n\n')}\n`;
}
