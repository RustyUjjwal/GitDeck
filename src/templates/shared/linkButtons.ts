import { GeneratedLinkButtonsBundle, MixtapeConfig, ReadmeTemplateId } from '../../types/studio';
import { resolveValorantRank, THEME_PRESETS } from '../../config/presets';
import { applyAccentOverrideToSvg, resolveActiveAccentOverride } from './accentOverride';
import { applyCustomFontToSvg, resolveActiveCustomFont } from './customFont';
import { sanitizeConfigForSvgRender } from './postProcess';
import { MONO_STACK, sanitizeSvgColor, SANS_STACK } from './svgUtils';

export type LinkKind = 'github' | 'website' | 'linkedin' | 'twitter' | 'email';

interface LinkMeta {
  label: string;
  upperLabel: string;
  code: string;
  width: number;
  isPrimary: boolean;
}

function getLinkMeta(kind: LinkKind): LinkMeta {
  switch (kind) {
    case 'github':
      return { label: 'GitHub', upperLabel: 'GITHUB', code: 'GH', width: 136, isPrimary: true };
    case 'website':
      return { label: 'Website', upperLabel: 'WEBSITE', code: 'WB', width: 142, isPrimary: false };
    case 'linkedin':
      return { label: 'LinkedIn', upperLabel: 'LINKEDIN', code: 'IN', width: 148, isPrimary: false };
    case 'twitter':
      return { label: 'X', upperLabel: 'X', code: 'X', width: 102, isPrimary: false };
    case 'email':
      return { label: 'Email', upperLabel: 'EMAIL', code: 'EM', width: 126, isPrimary: false };
  }
}

export function getLinkButtonDimensions(
  templateId: ReadmeTemplateId,
  kind: LinkKind
): { width: number; height: number } {
  const base = getLinkMeta(kind).width;
  const height = 36;
  switch (templateId) {
    case 'mixtape':
    case 'solar':
    case 'galaxy':
      return { width: base, height };
    case 'holo':
      return { width: base - 4, height };
    case 'metro':
      return { width: base + 12, height };
    case 'circuit':
    case 'anime':
    case 'valorant':
    case 'gtavi':
      return { width: base + 6, height };
    default:
      return { width: base + 4, height };
  }
}

function renderGitHubIcon(x: number, y: number, color: string): string {
  return `<g transform="translate(${x}, ${y}) scale(0.667)">
    <path fill="${color}" fill-rule="evenodd" clip-rule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
  </g>`;
}

function renderWebsiteIcon(x: number, y: number, color: string): string {
  return `<g transform="translate(${x}, ${y}) scale(0.667)" fill="none" stroke="${color}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <circle cx="12" cy="12" r="9.5" />
    <path d="M2.5 12h19" />
    <path d="M12 2.5a14.5 14.5 0 0 1 3.8 9.5 14.5 14.5 0 0 1-3.8 9.5 14.5 14.5 0 0 1-3.8-9.5A14.5 14.5 0 0 1 12 2.5z" />
  </g>`;
}

function renderLinkedInIcon(x: number, y: number, color: string): string {
  return `<g transform="translate(${x}, ${y}) scale(0.667)">
    <path fill="${color}" d="M4.98 3.5a2.1 2.1 0 1 0 0 4.2 2.1 2.1 0 0 0 0-4.2zM3.2 9h3.56v11.5H3.2V9zm5.8 0h3.41v1.57h.05c.47-.9 1.63-1.85 3.36-1.85 3.59 0 4.25 2.36 4.25 5.44V20.5h-3.56v-5.6c0-1.34-.02-3.06-1.86-3.06-1.86 0-2.15 1.46-2.15 2.96v5.7H9V9z" />
  </g>`;
}

function renderTwitterIcon(x: number, y: number, color: string): string {
  return `<g transform="translate(${x}, ${y}) scale(0.667)">
    <path fill="${color}" d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </g>`;
}

function renderEmailIcon(x: number, y: number, color: string): string {
  return `<g transform="translate(${x}, ${y}) scale(0.667)" fill="none" stroke="${color}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <rect x="2.5" y="4.5" width="19" height="15" rx="2.5" />
    <path d="M3.5 6.5L12 13l8.5-6.5" />
  </g>`;
}

function renderSocialIcon(kind: LinkKind, x: number, y: number, color: string): string {
  switch (kind) {
    case 'github':
      return renderGitHubIcon(x, y, color);
    case 'website':
      return renderWebsiteIcon(x, y, color);
    case 'linkedin':
      return renderLinkedInIcon(x, y, color);
    case 'twitter':
      return renderTwitterIcon(x, y, color);
    case 'email':
      return renderEmailIcon(x, y, color);
  }
}

function renderArrowIcon(x: number, y: number, color: string): string {
  return `<g transform="translate(${x}, ${y})" fill="none" stroke="${color}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
    <path d="M1 8L8 1" />
    <path d="M3 1h5v5" />
  </g>`;
}

function buildBundle(render: (kind: LinkKind) => string): GeneratedLinkButtonsBundle {
  return {
    'link-github.svg': render('github'),
    'link-website.svg': render('website'),
    'link-linkedin.svg': render('linkedin'),
    'link-twitter.svg': render('twitter'),
    'link-email.svg': render('email'),
  };
}

function generateMixtapeLinkButton(config: MixtapeConfig, kind: LinkKind): string {
  const theme = THEME_PRESETS[config.themeId] || THEME_PRESETS.classic;
  const meta = getLinkMeta(kind);
  const label = meta.upperLabel;
  const width = meta.width;
  const height = 36;
  const accent = meta.isPrimary ? theme.stripe2 : theme.barFill;
  const icon = renderSocialIcon(kind, 20, 10, theme.cardInk);

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-label="${meta.label}">
  <rect x="1.5" y="1.5" width="${width - 3}" height="${height - 3}" rx="7" fill="${theme.cardPaper}" stroke="${theme.cardDivider}" stroke-width="1.5" />
  <rect x="6" y="7" width="3.5" height="22" rx="1.75" fill="${accent}" />
  <rect x="11" y="7" width="1.8" height="22" rx="0.9" fill="${theme.stripe1}" opacity="0.7" />
  <line x1="12" y1="${height - 3.5}" x2="${width - 12}" y2="${height - 3.5}" stroke="${theme.cardDivider}" stroke-width="0.9" opacity="0.7" />
  ${icon}
  <text x="43" y="22.5" font-family="${MONO_STACK}" font-size="11.5" font-weight="700" letter-spacing="0.9" fill="${theme.cardInk}">${label}</text>
  <polygon points="${width - 19},14.5 ${width - 19},21.5 ${width - 13},18" fill="${accent}" />
</svg>`;
}

function generateHoloLinkButton(config: MixtapeConfig, kind: LinkKind): string {
  const meta = getLinkMeta(kind);
  const isPearl = config.holoStyleId === 'pearl-foil';
  const label = meta.label;
  const width = meta.width - 4;
  const height = 36;
  const gradId = `holo-btn-border-${kind}`;
  const sheenId = `holo-btn-sheen-${kind}`;
  const clipId = `holo-btn-clip-${kind}`;
  const accent = isPearl
    ? (meta.isPrimary ? '#7c3aed' : '#0284c7')
    : (meta.isPrimary ? '#c084fc' : '#38bdf8');
  const bg = isPearl ? '#fbfaf7' : '#100e1c';
  const ink = isPearl ? '#181526' : '#f8fafc';
  const stop0 = isPearl
    ? (meta.isPrimary ? '#8b5cf6' : '#0ea5e9')
    : (meta.isPrimary ? '#c084fc' : '#38bdf8');
  const stop50 = isPearl
    ? (meta.isPrimary ? '#0ea5e9' : '#10b981')
    : (meta.isPrimary ? '#38bdf8' : '#34d399');
  const stop100 = isPearl
    ? (meta.isPrimary ? '#ec4899' : '#8b5cf6')
    : (meta.isPrimary ? '#f472b6' : '#c084fc');
  const sheenColor = isPearl ? '#a78bfa' : '#ffffff';
  const icon = renderSocialIcon(kind, 16, 10, ink);

  const animCss = config.animateReels
    ? `<style>
    @keyframes holoBtnSweep {
      0%, 100% { transform: translateX(-110px); opacity: 0.12; }
      50% { transform: translateX(130px); opacity: 0.32; }
    }
    .btn-sheen { animation: holoBtnSweep 5.5s ease-in-out infinite; }
  </style>`
    : '';

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-label="${label}">
  <defs>
    <linearGradient id="${gradId}" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${stop0}" />
      <stop offset="50%" stop-color="${stop50}" />
      <stop offset="100%" stop-color="${stop100}" />
    </linearGradient>
    <linearGradient id="${sheenId}" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="${sheenColor}" stop-opacity="0" />
      <stop offset="50%" stop-color="${sheenColor}" stop-opacity="${isPearl ? '0.28' : '0.7'}" />
      <stop offset="100%" stop-color="${sheenColor}" stop-opacity="0" />
    </linearGradient>
    <clipPath id="${clipId}">
      <rect x="2" y="2" width="${width - 4}" height="${height - 4}" rx="8" />
    </clipPath>
  </defs>
  ${animCss}
  <rect x="1.5" y="1.5" width="${width - 3}" height="${height - 3}" rx="8.5" fill="${bg}" stroke="url(#${gradId})" stroke-width="1.5" />
  <g clip-path="url(#${clipId})">
    <rect x="0" y="0" width="${width}" height="15" fill="#ffffff" opacity="${isPearl ? '0.6' : '0.04'}" />
    <polygon class="btn-sheen" points="0,0 26,0 10,${height} -16,${height}" fill="url(#${sheenId})" opacity="${isPearl ? '0.24' : '0.18'}" />
  </g>
  ${icon}
  <text x="39" y="22.5" font-family="${SANS_STACK}" font-size="12.5" font-weight="700" fill="${ink}">${label}</text>
  ${renderArrowIcon(width - 21, 13.5, accent)}
</svg>`;
}

function generateMetroLinkButton(config: MixtapeConfig, kind: LinkKind): string {
  const meta = getLinkMeta(kind);
  const isDaylight = config.metroStyleId === 'daylight-map';
  const label = meta.label;
  const lineCode = meta.code;
  const lineIndex =
    kind === 'github' ? 0 : kind === 'website' ? 1 : kind === 'linkedin' ? 2 : kind === 'twitter' ? 3 : 4;
  const fallbackColors = ['#3b82f6', '#22c55e', '#f59e0b', '#a855f7', '#06b6d4'];
  const activeAccent = resolveActiveAccentOverride(config);
  const lineColor = sanitizeSvgColor(
    meta.isPrimary && activeAccent
      ? activeAccent.color
      : config.genres[lineIndex]?.color || fallbackColors[lineIndex],
    fallbackColors[lineIndex]
  );
  const width = meta.width + 12;
  const height = 36;
  const bg = isDaylight ? '#fbfaf6' : '#0f141e';
  const border = isDaylight ? '#d8d2c6' : '#28354a';
  const iconColor = isDaylight ? '#334155' : '#e2e8f0';
  const textColor = isDaylight ? '#141923' : '#f1f5f9';
  const badgeInk = isDaylight ? '#ffffff' : '#0a0e16';
  const icon = renderSocialIcon(kind, 39, 10, iconColor);

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-label="${label}">
  <rect x="1.5" y="1.5" width="${width - 3}" height="${height - 3}" rx="6.5" fill="${bg}" stroke="${border}" stroke-width="1.4" />
  <rect x="1.5" y="1.5" width="${width - 3}" height="3" rx="1.5" fill="${lineColor}" />
  <rect x="9" y="10.5" width="23" height="16" rx="3.5" fill="${lineColor}" />
  <text x="20.5" y="21.5" text-anchor="middle" font-family="${MONO_STACK}" font-size="9" font-weight="800" fill="${badgeInk}">${lineCode}</text>
  ${icon}
  <text x="61" y="22.5" font-family="${SANS_STACK}" font-size="12.5" font-weight="700" fill="${textColor}">${label}</text>
  <path d="M${width - 18} 14.5 L${width - 13.5} 18.5 L${width - 18} 22.5" fill="none" stroke="${lineColor}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />
</svg>`;
}

function generateSolarLinkButton(config: MixtapeConfig, kind: LinkKind): string {
  const meta = getLinkMeta(kind);
  const isChart = config.solarStyleId === 'observatory-chart';
  const label = meta.label;
  const width = meta.width;
  const height = 36;
  const borderId = `solar-btn-border-${kind}`;
  const glowId = `solar-btn-glow-${kind}`;
  const accent = isChart
    ? (meta.isPrimary ? '#b87324' : '#2e5c8a')
    : (meta.isPrimary ? '#fbbf24' : '#38bdf8');
  const secondary = isChart
    ? (meta.isPrimary ? '#8c5620' : '#4a6b8a')
    : (meta.isPrimary ? '#f59e0b' : '#818cf8');
  const bg = isChart ? '#faf7ef' : '#090d1a';
  const textColor = isChart ? '#162033' : '#f8fafc';
  const iconColor = isChart ? '#1e293b' : (meta.isPrimary ? '#fffbeb' : '#f0f9ff');
  const speckColor = isChart ? '#8b7a5e' : '#e2e8f0';
  const icon = renderSocialIcon(kind, 18, 10, iconColor);

  const animCss = config.animateReels
    ? `<style>
    @keyframes solarPulse {
      0%, 100% { opacity: 0.55; }
      50% { opacity: 1; }
    }
    .orb-dot { animation: solarPulse 3.2s ease-in-out infinite; }
  </style>`
    : '';

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-label="${label}">
  <defs>
    <linearGradient id="${borderId}" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${accent}" stop-opacity="${isChart ? '0.78' : '0.85'}" />
      <stop offset="100%" stop-color="${secondary}" stop-opacity="${isChart ? '0.42' : '0.45'}" />
    </linearGradient>
    <radialGradient id="${glowId}" cx="22%" cy="50%" r="60%">
      <stop offset="0%" stop-color="${accent}" stop-opacity="${isChart ? '0.12' : '0.22'}" />
      <stop offset="100%" stop-color="${accent}" stop-opacity="0" />
    </radialGradient>
  </defs>
  ${animCss}
  <rect x="1.5" y="1.5" width="${width - 3}" height="${height - 3}" rx="18" fill="${bg}" stroke="url(#${borderId})" stroke-width="1.4" />
  <rect x="2" y="2" width="${width - 4}" height="${height - 4}" rx="17" fill="url(#${glowId})" />
  <circle cx="${width - 32}" cy="9" r="0.9" fill="${speckColor}" opacity="0.55" />
  <circle cx="${width - 14}" cy="26" r="0.7" fill="${accent}" opacity="0.65" />
  <circle cx="11" cy="25" r="0.7" fill="${speckColor}" opacity="0.45" />
  ${icon}
  <text x="41" y="22.5" font-family="${SANS_STACK}" font-size="12.5" font-weight="700" fill="${textColor}">${label}</text>
  <circle cx="${width - 18}" cy="18" r="6" fill="none" stroke="${accent}" stroke-width="0.9" stroke-dasharray="2 2" opacity="0.65" />
  <circle class="orb-dot" cx="${width - 18}" cy="18" r="2.6" fill="${accent}" />
</svg>`;
}

function generateGalaxyLinkButton(config: MixtapeConfig, kind: LinkKind): string {
  const meta = getLinkMeta(kind);
  const isDust = config.galaxyStyleId === 'solar-dust';
  const isIvory = config.galaxyStyleId === 'celestial-ivory';
  const label = meta.label;
  const width = meta.width;
  const height = 36;
  const borderId = `galaxy-btn-border-${kind}`;
  const glowId = `galaxy-btn-glow-${kind}`;
  const accent = isIvory
    ? (meta.isPrimary ? '#4f46e5' : '#0284c7')
    : isDust
      ? (meta.isPrimary ? '#e0a458' : '#c96f53')
      : (meta.isPrimary ? '#818cf8' : '#38bdf8');
  const secondary = isIvory
    ? (meta.isPrimary ? '#6366f1' : '#0d9488')
    : isDust
      ? (meta.isPrimary ? '#c96f53' : '#d49a6a')
      : (meta.isPrimary ? '#38bdf8' : '#34d399');
  const bg = isIvory ? '#f8f6f0' : isDust ? '#16110e' : '#070b1a';
  const borderTop = isIvory ? '#a5b4fc' : isDust ? '#f5d9b2' : '#c7d2fe';
  const speckMain = isIvory ? '#475569' : isDust ? '#f3dfc1' : '#e0e7ff';
  const speckSub = isIvory ? '#6366f1' : isDust ? '#d8a47f' : '#93c5fd';
  const textColor = isIvory ? '#0f172a' : isDust ? '#faf5ee' : '#f8fafc';
  const iconColor = isIvory ? '#1e293b' : isDust ? '#faf5ee' : (meta.isPrimary ? '#eef2ff' : '#ecfeff');
  const icon = renderSocialIcon(kind, 18, 10, iconColor);

  const animCss = config.animateReels
    ? `<style>
    @keyframes galaxyStarPulse {
      0%, 100% { opacity: 0.5; }
      50% { opacity: 1; }
    }
    .g-star { animation: galaxyStarPulse 3s ease-in-out infinite; }
  </style>`
    : '';

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-label="${label}">
  <defs>
    <linearGradient id="${borderId}" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${borderTop}" stop-opacity="0.72" />
      <stop offset="50%" stop-color="${accent}" stop-opacity="0.82" />
      <stop offset="100%" stop-color="${secondary}" stop-opacity="0.55" />
    </linearGradient>
    <radialGradient id="${glowId}" cx="50%" cy="0%" r="85%">
      <stop offset="0%" stop-color="${accent}" stop-opacity="0.28" />
      <stop offset="100%" stop-color="${bg}" stop-opacity="0" />
    </radialGradient>
  </defs>
  ${animCss}
  <rect x="1.5" y="1.5" width="${width - 3}" height="${height - 3}" rx="18" fill="${bg}" stroke="url(#${borderId})" stroke-width="1.4" />
  <rect x="2" y="2" width="${width - 4}" height="${height - 4}" rx="17" fill="url(#${glowId})" />
  <circle cx="${width - 28}" cy="10" r="0.9" fill="${speckMain}" opacity="0.7" />
  <circle cx="${width - 14}" cy="24" r="0.8" fill="${secondary}" opacity="0.65" />
  <circle cx="12" cy="25" r="0.75" fill="${speckSub}" opacity="0.5" />
  ${icon}
  <text x="41" y="22.5" font-family="${SANS_STACK}" font-size="12.5" font-weight="700" fill="${textColor}">${label}</text>
  <path class="g-star" d="M${width - 17} 13 L${width - 15.6} 16.6 L${width - 12} 18 L${width - 15.6} 19.4 L${width - 17} 23 L${width - 18.4} 19.4 L${width - 22} 18 L${width - 18.4} 16.6 Z" fill="${accent}" />
</svg>`;
}

function generatePixelLinkButton(config: MixtapeConfig, kind: LinkKind): string {
  const meta = getLinkMeta(kind);
  const isAmber = config.pixelStyleId === 'amber-crt';
  const isSunlit = config.pixelStyleId === 'sunlit-studio';
  const label = meta.upperLabel;
  const width = meta.width + 4;
  const height = 36;
  const accent = isSunlit
    ? (meta.isPrimary ? '#15803d' : '#0284c7')
    : isAmber
      ? (meta.isPrimary ? '#e5a54b' : '#d97757')
      : (meta.isPrimary ? '#4ade80' : '#38bdf8');
  const bg = isSunlit ? '#faf7f0' : isAmber ? '#161311' : '#11151d';
  const border = isSunlit ? '#cfc5b2' : isAmber ? '#382f28' : '#2c374b';
  const ink = isSunlit ? '#1c1917' : isAmber ? '#faf4ec' : '#f8fafc';
  const icon = renderSocialIcon(kind, 24, 10, ink);

  const animCss = config.animateReels
    ? `<style>
    @keyframes pxCursorBlink {
      0%, 49% { opacity: 1; }
      50%, 100% { opacity: 0.2; }
    }
    .px-blink { animation: pxCursorBlink 1.2s steps(1) infinite; }
  </style>`
    : '';

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-label="${meta.label}">
  ${animCss}
  <rect x="1.5" y="1.5" width="${width - 3}" height="${height - 3}" rx="4" fill="${bg}" stroke="${border}" stroke-width="1.5" />
  <rect x="4" y="4" width="4" height="4" fill="${accent}" />
  <rect x="${width - 8}" y="${height - 8}" width="4" height="4" fill="${accent}" opacity="0.65" />
  <text x="11" y="22.5" font-family="${MONO_STACK}" font-size="12" font-weight="800" fill="${accent}">&gt;</text>
  ${icon}
  <text x="46" y="22.5" font-family="${MONO_STACK}" font-size="11.5" font-weight="700" letter-spacing="1.2" fill="${ink}">${label}</text>
  <rect class="px-blink" x="${width - 17}" y="13.5" width="5" height="10" fill="${accent}" />
</svg>`;
}

function generateSignalLinkButton(config: MixtapeConfig, kind: LinkKind): string {
  const meta = getLinkMeta(kind);
  const isEmerald = config.signalStyleId === 'radar-emerald';
  const isDaylight = config.signalStyleId === 'daylight-telemetry';
  const label = meta.upperLabel;
  const width = meta.width + 4;
  const height = 36;
  const accent = isDaylight
    ? (meta.isPrimary ? '#2563eb' : '#0284c7')
    : isEmerald
      ? (meta.isPrimary ? '#34d399' : '#5eead4')
      : (meta.isPrimary ? '#60a5fa' : '#38bdf8');
  const bg = isDaylight ? '#ffffff' : isEmerald ? '#071411' : '#070b18';
  const border = isDaylight ? '#cbd7ea' : isEmerald ? '#193d32' : '#22355f';
  const ringStroke = isDaylight ? '#93b4e8' : isEmerald ? '#225949' : '#2d4780';
  const iconColor = isDaylight ? '#1e293b' : isEmerald ? '#d1fae5' : '#e2e8f0';
  const textColor = isDaylight ? '#0f172a' : isEmerald ? '#ecfdf5' : '#f1f5f9';
  const icon = renderSocialIcon(kind, 16, 10, iconColor);

  const animCss = config.animateReels
    ? `<style>
    @keyframes sigDotPulse {
      0%, 100% { opacity: 0.45; }
      50% { opacity: 1; }
    }
    .sig-dot { animation: sigDotPulse 2.6s ease-in-out infinite; }
  </style>`
    : '';

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-label="${meta.label}">
  ${animCss}
  <rect x="1.5" y="1.5" width="${width - 3}" height="${height - 3}" rx="10" fill="${bg}" stroke="${border}" stroke-width="1.35" />
  <line x1="12" y1="2" x2="${width - 12}" y2="2" stroke="${accent}" stroke-opacity="0.45" stroke-width="1" />
  ${icon}
  <text x="40" y="22.5" font-family="${MONO_STACK}" font-size="11" font-weight="700" letter-spacing="1.4" fill="${textColor}">${label}</text>
  <circle cx="${width - 18}" cy="18" r="5.5" fill="none" stroke="${ringStroke}" stroke-width="1" stroke-dasharray="2 2" />
  <circle class="sig-dot" cx="${width - 18}" cy="18" r="2.5" fill="${accent}" />
</svg>`;
}

function generateCircuitLinkButton(config: MixtapeConfig, kind: LinkKind): string {
  const meta = getLinkMeta(kind);
  const isCyberpunk = (config.circuitStyleId || 'cyberpunk') === 'cyberpunk';
  const isCeramic = config.circuitStyleId === 'ceramic-pcb';
  const label = meta.upperLabel;
  const width = meta.width + 6;
  const height = 36;
  const primary = isCyberpunk
    ? (meta.isPrimary ? '#ff2e97' : '#42e8e0')
    : isCeramic
      ? '#0b8a87'
      : '#42e8e0';
  const secondary = isCyberpunk ? (meta.isPrimary ? '#42e8e0' : '#facc15') : primary;
  const bg = isCyberpunk ? '#080614' : isCeramic ? '#f3f6fa' : '#090d14';
  const inkColor = isCeramic ? '#0f172a' : '#f4f5f9';
  const borderStroke = isCeramic ? '#c5d2e0' : '#1d4450';
  const gradId = `cb-btn-grad-${kind}`;
  const icon = renderSocialIcon(kind, 20, 10, inkColor);

  const animCss = config.animateReels
    ? `<style>
    @keyframes cbPadPulse {
      0%, 100% { opacity: 0.45; }
      50% { opacity: 1; }
    }
    .cb-pad { animation: cbPadPulse 2.4s ease-in-out infinite; }
  </style>`
    : '';

  const poly = `8,1.5 ${width - 1.5},1.5 ${width - 1.5},${height - 8} ${width - 8},${height - 1.5} 1.5,${height - 1.5} 1.5,8`;
  if (isCyberpunk) {
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-label="${meta.label}">
  <defs>
    <linearGradient id="${gradId}" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${primary}" />
      <stop offset="50%" stop-color="#a855f7" />
      <stop offset="100%" stop-color="${secondary}" />
    </linearGradient>
  </defs>
  ${animCss}
  <polygon points="${poly}" fill="${bg}" stroke="url(#${gradId})" stroke-width="1.5" />
  <rect x="6" y="8" width="3" height="20" rx="1" fill="${primary}" />
  ${icon}
  <text x="44" y="22.5" font-family="${MONO_STACK}" font-size="11" font-weight="800" letter-spacing="1.4" fill="#f8fafc">${label}</text>
  <circle cx="${width - 18}" cy="18" r="5" fill="none" stroke="${secondary}" stroke-width="1" opacity="0.65" />
  <circle class="cb-pad" cx="${width - 18}" cy="18" r="2.4" fill="${secondary}" />
</svg>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-label="${meta.label}">
  ${animCss}
  <polygon points="${poly}" fill="${bg}" stroke="${borderStroke}" stroke-width="1.4" />
  <path d="M2 12 L9 12 L13 8" fill="none" stroke="${primary}" stroke-width="1.2" opacity="0.7" />
  <path d="M${width - 2} ${height - 12} L${width - 9} ${height - 12} L${width - 13} ${height - 8}" fill="none" stroke="${primary}" stroke-width="1.2" opacity="0.7" />
  <circle cx="13" cy="8" r="1.7" fill="${primary}" />
  <circle cx="${width - 13}" cy="${height - 8}" r="1.7" fill="${primary}" opacity="0.75" />
  ${icon}
  <text x="44" y="22.5" font-family="${MONO_STACK}" font-size="11" font-weight="700" letter-spacing="1.4" fill="${inkColor}">${label}</text>
  <circle cx="${width - 18}" cy="18" r="5" fill="none" stroke="${primary}" stroke-width="1" opacity="0.55" />
  <circle class="cb-pad" cx="${width - 18}" cy="18" r="2.3" fill="${primary}" />
</svg>`;
}

function generateAnimeLinkButton(config: MixtapeConfig, kind: LinkKind): string {
  const meta = getLinkMeta(kind);
  const isInk = config.animeStyleId === 'manga-ink';
  const label = meta.upperLabel;
  const width = meta.width + 6;
  const height = 36;
  const bg = isInk ? '#f7f4ec' : '#0c0e21';
  const border = isInk ? '#141416' : '#342c5c';
  const accent = isInk ? '#dc2626' : meta.isPrimary ? '#f43f5e' : '#f9a8d4';
  const ink = isInk ? '#141416' : '#faf7ff';
  const poly = `8,1.5 ${width - 1.5},1.5 ${width - 1.5},${height - 8} ${width - 8},${height - 1.5} 1.5,${height - 1.5} 1.5,8`;
  const icon = renderSocialIcon(kind, 20, 10, ink);

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-label="${meta.label}">
  <polygon points="${poly}" fill="${bg}" stroke="${border}" stroke-width="${isInk ? '2' : '1.4'}" />
  <rect x="6" y="7" width="3.5" height="22" rx="1" fill="${accent}" />
  ${icon}
  <text x="44" y="22.5" font-family="${MONO_STACK}" font-size="11" font-weight="800" letter-spacing="1.4" fill="${ink}">${label}</text>
  <path d="M ${width - 18} 13.5 C ${width - 14} 11.5, ${width - 10} 15, ${width - 12} 19 C ${width - 14.5} 22, ${width - 19} 20.5, ${width - 18} 13.5 Z" fill="${accent}" />
</svg>`;
}

function getValorantLinkAccent(
  config: MixtapeConfig,
  kind: LinkKind,
  rank: ReturnType<typeof resolveValorantRank>
): string {
  if (config.valorantStyleId === 'rank-edition') {
    switch (kind) {
      case 'github':
        return rank.primary;
      case 'website':
        return rank.secondary;
      case 'linkedin':
        return rank.id === 'platinum' || rank.id === 'silver' ? '#d9a944' : '#56a8e8';
      case 'twitter':
        return rank.id === 'gold' || rank.id === 'radiant' || rank.id === 'bronze'
          ? '#34bd8b'
          : rank.gold;
      case 'email':
        return rank.id === 'diamond' ? '#dc4b66' : '#a97be8';
    }
  }

  if (config.valorantStyleId === 'radianite-light') {
    switch (kind) {
      case 'github':
        return '#df3646';
      case 'website':
        return '#0f8b7d';
      case 'linkedin':
        return '#2b6cb0';
      case 'twitter':
        return '#b7791f';
      case 'email':
        return '#744ea8';
    }
  }

  switch (kind) {
    case 'github':
      return '#ff4655';
    case 'website':
      return '#2ee8c2';
    case 'linkedin':
      return '#56a8e8';
    case 'twitter':
      return '#e5b94c';
    case 'email':
      return '#a97be8';
  }
}

function generateValorantLinkButton(config: MixtapeConfig, kind: LinkKind): string {
  const meta = getLinkMeta(kind);
  const isRankEdition = config.valorantStyleId === 'rank-edition';
  const isLight = config.valorantStyleId === 'radianite-light';
  const rank = resolveValorantRank(config);
  const label = meta.upperLabel;
  const width = meta.width + 6;
  const height = 36;
  const bg = isRankEdition ? rank.bg : isLight ? '#ece8e1' : '#0f1923';
  const border = isRankEdition ? rank.borderStrong : isLight ? '#0f1923' : '#364f69';
  const accent = getValorantLinkAccent(config, kind, rank);
  const ink = isRankEdition ? rank.ink : isLight ? '#0f1923' : '#ece8e1';
  const poly = `8,1.5 ${width - 1.5},1.5 ${width - 1.5},${height - 8} ${width - 8},${height - 1.5} 1.5,${height - 1.5} 1.5,8`;
  const icon = renderSocialIcon(kind, 20, 10, ink);

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-label="${meta.label}">
  <polygon points="${poly}" fill="${bg}" stroke="${border}" stroke-width="${isLight ? '1.6' : '1.4'}" />
  <rect x="6" y="7" width="3.5" height="22" fill="${accent}" />
  ${icon}
  <text x="44" y="22.5" font-family="${MONO_STACK}" font-size="11" font-weight="800" letter-spacing="1.5" fill="${ink}">${label}</text>
  <polygon points="${width - 16},13.5 ${width - 11.5},18 ${width - 16},22.5 ${width - 20.5},18" fill="${accent}" />
</svg>`;
}

function generateGtaViLinkButton(config: MixtapeConfig, kind: LinkKind): string {
  const meta = getLinkMeta(kind);
  const isNight = config.gtaViStyleId === 'leonida-night';
  const isDay = config.gtaViStyleId === 'ocean-drive-day';
  const label = meta.upperLabel;
  const width = meta.width + 6;
  const height = 36;
  const bg = isDay ? '#faf4ec' : isNight ? '#111420' : '#181322';
  const border = isDay ? '#dcd0c0' : isNight ? '#2a3044' : '#3a2e4c';
  const accent = isDay
    ? (meta.isPrimary ? '#d93d76' : '#0d8a9c')
    : meta.isPrimary
      ? (isNight ? '#c9648e' : '#d47096')
      : isNight
        ? '#5cb3c4'
        : '#68b5c2';
  const ink = isDay ? '#1a1c28' : '#f1ecf2';
  const starFill = isDay ? '#b87a14' : '#d9b16e';
  const icon = renderSocialIcon(kind, 20, 10, ink);

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-label="${meta.label}">
  <rect x="1.5" y="1.5" width="${width - 3}" height="${height - 3}" rx="7.5" fill="${bg}" stroke="${border}" stroke-width="1.4" />
  <rect x="6" y="7" width="3.5" height="22" rx="1.5" fill="${accent}" />
  ${icon}
  <text x="44" y="22.5" font-family="${MONO_STACK}" font-size="11" font-weight="800" letter-spacing="1.5" fill="${ink}">${label}</text>
  <polygon points="${width - 16},12.2 ${width - 14.3},16.1 ${width - 10.2},16.4 ${width - 13.3},19.1 ${width - 12.4},23.2 ${width - 16},21 ${width - 19.6},23.2 ${width - 18.7},19.1 ${width - 21.8},16.4 ${width - 17.7},16.1" fill="${starFill}" />
</svg>`;
}

function generateStyledBadgeButton(
  kind: LinkKind,
  opts: { bg: string; border: string; accent: string; ink: string; rx: number; borderWidth?: number }
): string {
  const meta = getLinkMeta(kind);
  const label = meta.upperLabel;
  const width = meta.width + 4;
  const height = 36;
  const icon = renderSocialIcon(kind, 20, 10, opts.ink);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-label="${meta.label}">
  <rect x="1.5" y="1.5" width="${width - 3}" height="${height - 3}" rx="${opts.rx}" fill="${opts.bg}" stroke="${opts.border}" stroke-width="${opts.borderWidth ?? 1.4}" />
  <rect x="6" y="7" width="3.5" height="22" rx="1" fill="${opts.accent}" />
  ${icon}
  <text x="44" y="22.5" font-family="${MONO_STACK}" font-size="11" font-weight="800" letter-spacing="1.4" fill="${opts.ink}">${label}</text>
  ${renderArrowIcon(width - 21, 13.5, opts.accent)}
</svg>`;
}

function buildStyledBundle(opts: {
  bg: string;
  border: string;
  ink: string;
  rx: number;
  borderWidth?: number;
  primaryAccent: string;
  secondaryAccent: string;
}): GeneratedLinkButtonsBundle {
  return buildBundle((kind) =>
    generateStyledBadgeButton(kind, {
      bg: opts.bg,
      border: opts.border,
      ink: opts.ink,
      rx: opts.rx,
      borderWidth: opts.borderWidth,
      accent: kind === 'github' ? opts.primaryAccent : opts.secondaryAccent,
    })
  );
}

function generateRawThemeLinkButtons(config: MixtapeConfig): GeneratedLinkButtonsBundle {
  if (config.templateId === 'chrono') {
    const ivory = config.chronoStyleId === 'ivory-dial';
    return buildStyledBundle({
      bg: ivory ? '#f5f2ea' : '#12151a',
      border: ivory ? '#d5cfc0' : '#2a313c',
      ink: ivory ? '#1a1e24' : '#eceef2',
      rx: 6,
      primaryAccent: ivory ? '#a34a3c' : '#c8685a',
      secondaryAccent: ivory ? '#4a6482' : '#7ea2c6',
    });
  }
  if (config.templateId === 'ukiyoe') {
    const indigo = config.ukiyoeStyleId === 'sumi-indigo';
    return buildStyledBundle({
      bg: indigo ? '#101824' : '#f4eee1',
      border: indigo ? '#2d4059' : '#c8bea8',
      ink: indigo ? '#ede6d8' : '#1d2430',
      rx: 4,
      primaryAccent: indigo ? '#c9624c' : '#b84735',
      secondaryAccent: indigo ? '#7da6c2' : '#2d4d6e',
    });
  }
  if (config.templateId === 'cad') {
    const vellum = config.cadStyleId === 'graphite-vellum';
    return buildStyledBundle({
      bg: vellum ? '#f4f2ec' : '#12263d',
      border: vellum ? '#c4c0b4' : '#355982',
      ink: vellum ? '#1e242b' : '#e8f1fa',
      rx: 2,
      borderWidth: 1.5,
      primaryAccent: vellum ? '#30557a' : '#7ec4e8',
      secondaryAccent: vellum ? '#b46238' : '#e09f45',
    });
  }
  if (config.templateId === 'botanical') {
    const night = config.botanicalStyleId === 'night-conservatory';
    return buildStyledBundle({
      bg: night ? '#111814' : '#f5f0e6',
      border: night ? '#2d4034' : '#cfc5b2',
      ink: night ? '#e8e4d8' : '#222b24',
      rx: 6,
      primaryAccent: night ? '#7aa885' : '#4a6e54',
      secondaryAccent: night ? '#c89b6e' : '#9c6644',
    });
  }
  if (config.templateId === 'cinema') {
    const daylight = config.cinemaStyleId === 'daylight-contact';
    const kodak = config.cinemaStyleId === 'warm-kodak';
    return buildStyledBundle({
      bg: daylight ? '#f5f1e8' : kodak ? '#191410' : '#121316',
      border: daylight ? '#c7bca8' : kodak ? '#3f3227' : '#2b2e35',
      ink: daylight ? '#1a1816' : kodak ? '#f0e6d8' : '#eceef0',
      rx: 5,
      primaryAccent: daylight ? '#b56e1e' : kodak ? '#d89b52' : '#c2b59b',
      secondaryAccent: daylight ? '#8f3a2e' : kodak ? '#c46c52' : '#8d99ae',
    });
  }
  if (config.templateId === 'aviation') {
    const cream = config.aviationStyleId === 'lounge-cream';
    return buildStyledBundle({
      bg: cream ? '#f4efe6' : '#10151c',
      border: cream ? '#cfc6b6' : '#273447',
      ink: cream ? '#18212d' : '#eef2f6',
      rx: 6,
      primaryAccent: cream ? '#b85c38' : '#e09a4b',
      secondaryAccent: cream ? '#2b557a' : '#6ea8cf',
    });
  }
  if (config.templateId === 'bento') {
    const light = config.bentoStyleId === 'clean-light';
    return buildStyledBundle({
      bg: light ? '#f6f8fa' : '#0d1117',
      border: light ? '#d0d7de' : '#30363d',
      ink: light ? '#1f2328' : '#f0f6fc',
      rx: 7,
      primaryAccent: light ? '#0969da' : '#58a6ff',
      secondaryAccent: light ? '#1a7f37' : '#3fb950',
    });
  }
  if (config.templateId === 'dossier') {
    const light = config.dossierStyleId === 'daylight-blueprint';
    return buildStyledBundle({
      bg: light ? '#f4f7fc' : '#070d18',
      border: light ? '#cbd5e1' : '#1a2f4f',
      ink: light ? '#0b1324' : '#f8fafc',
      rx: 5,
      primaryAccent: light ? '#0284c7' : '#22d3ee',
      secondaryAccent: light ? '#2563eb' : '#3b82f6',
    });
  }
  if (config.templateId === 'horizon') {
    const light = config.horizonStyleId === 'alpine-sunrise';
    return buildStyledBundle({
      bg: light ? '#f5f6fa' : '#0a0f1f',
      border: light ? '#cfd8ea' : '#28365c',
      ink: light ? '#0f172a' : '#f8fafc',
      rx: 7,
      primaryAccent: light ? '#2563eb' : '#60a5fa',
      secondaryAccent: light ? '#d97706' : '#f472b6',
    });
  }
  if (config.templateId === 'matrix') {
    const light = config.matrixStyleId === 'prism-blueprint';
    return buildStyledBundle({
      bg: light ? '#f2f5fb' : '#080c17',
      border: light ? '#c7d4eb' : '#253356',
      ink: light ? '#0f172a' : '#f8fafc',
      rx: 6,
      primaryAccent: light ? '#2563eb' : '#38bdf8',
      secondaryAccent: light ? '#7c3aed' : '#a855f7',
    });
  }
  if (config.templateId === 'sketchbook') {
    const dark = config.sketchStyleId === 'chalkboard-dark';
    return buildStyledBundle({
      bg: dark ? '#14171d' : '#fbf8f1',
      border: dark ? '#2c3340' : '#18181b',
      ink: dark ? '#f4f0e6' : '#18181b',
      rx: 5,
      borderWidth: 1.5,
      primaryAccent: dark ? '#fb923c' : '#ea580c',
      secondaryAccent: dark ? '#38bdf8' : '#0284c7',
    });
  }
  if (config.templateId === 'squares') {
    const light = config.squaresStyleId === 'crimson-light';
    return buildStyledBundle({
      bg: light ? '#fbf3ec' : '#140a0b',
      border: light ? '#d9b9b0' : '#4a262a',
      ink: light ? '#1e0b0c' : '#fbf3ec',
      rx: 4,
      primaryAccent: '#e1141a',
      secondaryAccent: light ? '#9a0b10' : '#ff5a5e',
    });
  }
  if (config.templateId === 'terminal') {
    const light = config.terminalStyleId === 'paper-tty';
    return buildStyledBundle({
      bg: light ? '#f6f3eb' : '#0b1017',
      border: light ? '#cfc5b4' : '#253142',
      ink: light ? '#161b22' : '#f0f6fc',
      rx: 4,
      primaryAccent: light ? '#15803d' : '#34d399',
      secondaryAccent: light ? '#1d4ed8' : '#38bdf8',
    });
  }
  if (config.templateId === 'f1') {
    const paddock = config.f1StyleId === 'paddock-white';
    const heritage = config.f1StyleId === 'heritage-racing';
    return buildStyledBundle({
      bg: paddock ? '#f4f6f8' : heritage ? '#0d1d17' : '#0d1015',
      border: paddock ? '#cfd6df' : heritage ? '#294c3f' : '#27303f',
      ink: paddock ? '#111827' : heritage ? '#ede6d6' : '#f0f3f7',
      rx: 6,
      primaryAccent: paddock ? '#d62828' : '#d93838',
      secondaryAccent: paddock ? '#7c3aed' : heritage ? '#d4a853' : '#9d6de8',
    });
  }
  if (config.templateId === 'classicos') {
    const crt = config.classicOsStyleId === 'phosphor-crt';
    return buildStyledBundle({
      bg: crt ? '#121a17' : '#faf8f3',
      border: crt ? '#5bb894' : '#18181b',
      ink: crt ? '#d7f2e5' : '#18181b',
      rx: 2,
      borderWidth: 1.6,
      primaryAccent: crt ? '#6ee7b7' : '#18181b',
      secondaryAccent: crt ? '#d9a45b' : '#4f46e5',
    });
  }
  if (config.templateId === 'vinyl') {
    const ivory = config.vinylStyleId === 'studio-ivory';
    const mid = config.vinylStyleId === 'midnight-pressing';
    return buildStyledBundle({
      bg: ivory ? '#f5f0e7' : mid ? '#0e1116' : '#19130f',
      border: ivory ? '#d3c8b6' : mid ? '#2b3444' : '#45352a',
      ink: ivory ? '#1c1917' : mid ? '#edf0f5' : '#f0e8dc',
      rx: 8,
      primaryAccent: ivory ? '#b5632f' : mid ? '#6da8c9' : '#c9854b',
      secondaryAccent: ivory ? '#8c4b22' : mid ? '#a7c6d9' : '#dfb384',
    });
  }
  if (config.templateId === 'grimoire') {
    const parch = config.grimoireStyleId === 'parchment-ink';
    return buildStyledBundle({
      bg: parch ? '#efe7d6' : '#111015',
      border: parch ? '#8f7754' : '#473d2c',
      ink: parch ? '#211a14' : '#eae3d4',
      rx: 5,
      primaryAccent: parch ? '#8c6525' : '#c8a45d',
      secondaryAccent: parch ? '#9e3832' : '#b84b47',
    });
  }
  if (config.templateId === 'broadsheet') {
    const noir = config.broadsheetStyleId === 'noir-edition';
    return buildStyledBundle({
      bg: noir ? '#121214' : '#f3eee4',
      border: noir ? '#e8e3d9' : '#171614',
      ink: noir ? '#ece7dd' : '#171614',
      rx: 3,
      borderWidth: 1.5,
      primaryAccent: noir ? '#c95649' : '#b83c2f',
      secondaryAccent: noir ? '#ece7dd' : '#171614',
    });
  }
  if (config.templateId === 'apollo') {
    const manual = config.apolloStyleId === 'mission-manual';
    const bp = config.apolloStyleId === 'blueprint';
    return buildStyledBundle({
      bg: manual ? '#f4f1e8' : bp ? '#10223b' : '#0f141a',
      border: manual ? '#c7bfae' : bp ? '#35598a' : '#2b3847',
      ink: manual ? '#182230' : bp ? '#ebf2fa' : '#edf1f5',
      rx: 6,
      primaryAccent: manual ? '#c2591e' : bp ? '#e07a47' : '#e09f45',
      secondaryAccent: manual ? '#1d5b7a' : bp ? '#7ec4e8' : '#52b2bf',
    });
  }
  if (config.templateId === 'aurora') {
    const light = config.auroraStyleId === 'pearl-glass';
    return buildStyledBundle({
      bg: light ? '#f4f6fb' : '#0d0e16',
      border: light ? '#d6deec' : '#282d4a',
      ink: light ? '#0f172a' : '#f4f6ff',
      rx: 10,
      primaryAccent: light ? '#0891b2' : '#22d3ee',
      secondaryAccent: light ? '#7c3aed' : '#a78bfa',
    });
  }
  if (config.templateId === 'commitcity') {
    const light = config.commitCityStyleId === 'daylight-skyline';
    return buildStyledBundle({
      bg: light ? '#f1f5f9' : '#0b0f1e',
      border: light ? '#cbd5e1' : '#252f52',
      ink: light ? '#0f172a' : '#f4f7ff',
      rx: 8,
      primaryAccent: light ? '#0284c7' : '#22d3ee',
      secondaryAccent: light ? '#6d28d9' : '#a78bfa',
    });
  }
  if (config.templateId === 'gtavi') {
    return buildBundle((kind) => generateGtaViLinkButton(config, kind));
  }
  if (config.templateId === 'valorant') {
    return buildBundle((kind) => generateValorantLinkButton(config, kind));
  }
  if (config.templateId === 'anime') {
    return buildBundle((kind) => generateAnimeLinkButton(config, kind));
  }
  if (config.templateId === 'circuit') {
    return buildBundle((kind) => generateCircuitLinkButton(config, kind));
  }
  if (config.templateId === 'signal') {
    return buildBundle((kind) => generateSignalLinkButton(config, kind));
  }
  if (config.templateId === 'pixel') {
    return buildBundle((kind) => generatePixelLinkButton(config, kind));
  }
  if (config.templateId === 'galaxy') {
    return buildBundle((kind) => generateGalaxyLinkButton(config, kind));
  }
  if (config.templateId === 'solar') {
    return buildBundle((kind) => generateSolarLinkButton(config, kind));
  }
  if (config.templateId === 'metro') {
    return buildBundle((kind) => generateMetroLinkButton(config, kind));
  }
  if (config.templateId === 'holo') {
    return buildBundle((kind) => generateHoloLinkButton(config, kind));
  }
  return buildBundle((kind) => generateMixtapeLinkButton(config, kind));
}

export function generateThemeLinkButtons(config: MixtapeConfig): GeneratedLinkButtonsBundle {
  const safeConfig = sanitizeConfigForSvgRender(config);
  const bundle = generateRawThemeLinkButtons(safeConfig);
  const resolved = resolveActiveCustomFont(safeConfig);
  const shouldEmbedFont = Boolean(resolved && !resolved.font.skipLinkButtons);
  const transform = (svg: string): string => {
    const tinted = applyAccentOverrideToSvg(svg, safeConfig);
    return shouldEmbedFont && resolved
      ? applyCustomFontToSvg(tinted, resolved.font, { isLinkButton: true })
      : tinted;
  };
  return {
    'link-github.svg': transform(bundle['link-github.svg']),
    'link-website.svg': transform(bundle['link-website.svg']),
    'link-linkedin.svg': transform(bundle['link-linkedin.svg']),
    'link-twitter.svg': transform(bundle['link-twitter.svg']),
    'link-email.svg': transform(bundle['link-email.svg']),
  };
}
