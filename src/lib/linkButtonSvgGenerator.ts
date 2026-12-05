import { MixtapeConfig, THEME_PRESETS } from '../types/mixtape';

const SANS_STACK =
  "-apple-system, BlinkMacSystemFont, 'Plus Jakarta Sans', 'Segoe UI', Helvetica, Arial, sans-serif";
const MONO_STACK =
  "'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace";

export interface GeneratedLinkButtonsBundle {
  'link-github.svg': string;
  'link-website.svg': string;
}

type LinkKind = 'github' | 'website';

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

function renderArrowIcon(x: number, y: number, color: string): string {
  return `<g transform="translate(${x}, ${y})" fill="none" stroke="${color}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
    <path d="M1 8L8 1" />
    <path d="M3 1h5v5" />
  </g>`;
}

function generateMixtapeLinkButton(config: MixtapeConfig, kind: LinkKind): string {
  const theme = THEME_PRESETS[config.themeId] || THEME_PRESETS.classic;
  const isGithub = kind === 'github';
  const label = isGithub ? 'GITHUB' : 'WEBSITE';
  const width = isGithub ? 132 : 138;
  const height = 36;
  const accent = isGithub ? theme.stripe2 : theme.barFill;
  const icon = isGithub
    ? renderGitHubIcon(20, 10, theme.cardInk)
    : renderWebsiteIcon(20, 10, theme.cardInk);

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-label="${label}">
  <rect x="1.5" y="1.5" width="${width - 3}" height="${height - 3}" rx="7" fill="${theme.cardPaper}" stroke="${theme.cardDivider}" stroke-width="1.5" />
  <!-- Tactile cassette stripe accent -->
  <rect x="6" y="7" width="3.5" height="22" rx="1.75" fill="${accent}" />
  <rect x="11" y="7" width="1.8" height="22" rx="0.9" fill="${theme.stripe1}" opacity="0.7" />
  <!-- Bottom bevel line -->
  <line x1="12" y1="${height - 3.5}" x2="${width - 12}" y2="${height - 3.5}" stroke="${theme.cardDivider}" stroke-width="0.9" opacity="0.7" />
  ${icon}
  <text x="43" y="22.5" font-family="${MONO_STACK}" font-size="11.5" font-weight="700" letter-spacing="0.9" fill="${theme.cardInk}">${label}</text>
  <polygon points="${width - 19},14.5 ${width - 19},21.5 ${width - 13},18" fill="${accent}" />
</svg>`;
}

function generateHoloLinkButton(config: MixtapeConfig, kind: LinkKind): string {
  const isGithub = kind === 'github';
  const label = isGithub ? 'GitHub' : 'Website';
  const width = isGithub ? 128 : 134;
  const height = 36;
  const gradId = `holo-btn-border-${kind}`;
  const sheenId = `holo-btn-sheen-${kind}`;
  const clipId = `holo-btn-clip-${kind}`;
  const accent = isGithub ? '#c084fc' : '#38bdf8';
  const icon = isGithub
    ? renderGitHubIcon(16, 10, '#f8fafc')
    : renderWebsiteIcon(16, 10, '#f8fafc');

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
      <stop offset="0%" stop-color="${isGithub ? '#c084fc' : '#38bdf8'}" />
      <stop offset="50%" stop-color="${isGithub ? '#38bdf8' : '#34d399'}" />
      <stop offset="100%" stop-color="${isGithub ? '#f472b6' : '#c084fc'}" />
    </linearGradient>
    <linearGradient id="${sheenId}" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#ffffff" stop-opacity="0" />
      <stop offset="50%" stop-color="#ffffff" stop-opacity="0.7" />
      <stop offset="100%" stop-color="#ffffff" stop-opacity="0" />
    </linearGradient>
    <clipPath id="${clipId}">
      <rect x="2" y="2" width="${width - 4}" height="${height - 4}" rx="8" />
    </clipPath>
  </defs>
  ${animCss}
  <rect x="1.5" y="1.5" width="${width - 3}" height="${height - 3}" rx="8.5" fill="#100e1c" stroke="url(#${gradId})" stroke-width="1.5" />
  <g clip-path="url(#${clipId})">
    <rect x="0" y="0" width="${width}" height="15" fill="#ffffff" opacity="0.04" />
    <polygon class="btn-sheen" points="0,0 26,0 10,${height} -16,${height}" fill="url(#${sheenId})" opacity="0.18" />
  </g>
  ${icon}
  <text x="39" y="22.5" font-family="${SANS_STACK}" font-size="12.5" font-weight="700" fill="#f8fafc">${label}</text>
  ${renderArrowIcon(width - 21, 13.5, accent)}
</svg>`;
}

function generateMetroLinkButton(config: MixtapeConfig, kind: LinkKind): string {
  const isGithub = kind === 'github';
  const label = isGithub ? 'GitHub' : 'Website';
  const lineCode = isGithub ? 'GH' : 'WB';
  const lineColor = isGithub
    ? config.genres[0]?.color || '#3b82f6'
    : config.genres[1]?.color || '#22c55e';
  const width = isGithub ? 142 : 148;
  const height = 36;
  const icon = isGithub
    ? renderGitHubIcon(39, 10, '#e2e8f0')
    : renderWebsiteIcon(39, 10, '#e2e8f0');

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-label="${label}">
  <rect x="1.5" y="1.5" width="${width - 3}" height="${height - 3}" rx="6.5" fill="#0f141e" stroke="#28354a" stroke-width="1.4" />
  <!-- Top transit line stripe -->
  <rect x="1.5" y="1.5" width="${width - 3}" height="3" rx="1.5" fill="${lineColor}" />
  <!-- Line badge -->
  <rect x="9" y="10.5" width="23" height="16" rx="3.5" fill="${lineColor}" />
  <text x="20.5" y="21.5" text-anchor="middle" font-family="${MONO_STACK}" font-size="9" font-weight="800" fill="#0a0e16">${lineCode}</text>
  ${icon}
  <text x="61" y="22.5" font-family="${SANS_STACK}" font-size="12.5" font-weight="700" fill="#f1f5f9">${label}</text>
  <!-- Transit directional chevron -->
  <path d="M${width - 18} 14.5 L${width - 13.5} 18.5 L${width - 18} 22.5" fill="none" stroke="${lineColor}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />
</svg>`;
}

function generateSolarLinkButton(config: MixtapeConfig, kind: LinkKind): string {
  const isGithub = kind === 'github';
  const label = isGithub ? 'GitHub' : 'Website';
  const width = isGithub ? 132 : 138;
  const height = 36;
  const borderId = `solar-btn-border-${kind}`;
  const glowId = `solar-btn-glow-${kind}`;
  const accent = isGithub ? '#fbbf24' : '#38bdf8';
  const secondary = isGithub ? '#f59e0b' : '#818cf8';
  const icon = isGithub
    ? renderGitHubIcon(18, 10, '#fffbeb')
    : renderWebsiteIcon(18, 10, '#f0f9ff');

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
      <stop offset="0%" stop-color="${accent}" stop-opacity="0.85" />
      <stop offset="100%" stop-color="${secondary}" stop-opacity="0.45" />
    </linearGradient>
    <radialGradient id="${glowId}" cx="22%" cy="50%" r="60%">
      <stop offset="0%" stop-color="${accent}" stop-opacity="0.22" />
      <stop offset="100%" stop-color="${accent}" stop-opacity="0" />
    </radialGradient>
  </defs>
  ${animCss}
  <rect x="1.5" y="1.5" width="${width - 3}" height="${height - 3}" rx="18" fill="#090d1a" stroke="url(#${borderId})" stroke-width="1.4" />
  <rect x="2" y="2" width="${width - 4}" height="${height - 4}" rx="17" fill="url(#${glowId})" />
  <!-- Tiny star specks -->
  <circle cx="${width - 32}" cy="9" r="0.9" fill="#e2e8f0" opacity="0.55" />
  <circle cx="${width - 14}" cy="26" r="0.7" fill="${accent}" opacity="0.65" />
  <circle cx="11" cy="25" r="0.7" fill="#cbd5e1" opacity="0.45" />
  ${icon}
  <text x="41" y="22.5" font-family="${SANS_STACK}" font-size="12.5" font-weight="700" fill="#f8fafc">${label}</text>
  <!-- Orbiting mini planet indicator -->
  <circle cx="${width - 18}" cy="18" r="6" fill="none" stroke="${accent}" stroke-width="0.9" stroke-dasharray="2 2" opacity="0.65" />
  <circle class="orb-dot" cx="${width - 18}" cy="18" r="2.6" fill="${accent}" />
</svg>`;
}

function generateGalaxyLinkButton(config: MixtapeConfig, kind: LinkKind): string {
  const isGithub = kind === 'github';
  const label = isGithub ? 'GitHub' : 'Website';
  const width = isGithub ? 132 : 138;
  const height = 36;
  const borderId = `galaxy-btn-border-${kind}`;
  const glowId = `galaxy-btn-glow-${kind}`;
  const accent = isGithub ? '#818cf8' : '#38bdf8';
  const secondary = isGithub ? '#38bdf8' : '#34d399';
  const icon = isGithub
    ? renderGitHubIcon(18, 10, '#eef2ff')
    : renderWebsiteIcon(18, 10, '#ecfeff');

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
      <stop offset="0%" stop-color="#c7d2fe" stop-opacity="0.75" />
      <stop offset="50%" stop-color="${accent}" stop-opacity="0.85" />
      <stop offset="100%" stop-color="${secondary}" stop-opacity="0.55" />
    </linearGradient>
    <radialGradient id="${glowId}" cx="50%" cy="0%" r="85%">
      <stop offset="0%" stop-color="${accent}" stop-opacity="0.32" />
      <stop offset="100%" stop-color="#070b1a" stop-opacity="0" />
    </radialGradient>
  </defs>
  ${animCss}
  <rect x="1.5" y="1.5" width="${width - 3}" height="${height - 3}" rx="18" fill="#070b1a" stroke="url(#${borderId})" stroke-width="1.4" />
  <rect x="2" y="2" width="${width - 4}" height="${height - 4}" rx="17" fill="url(#${glowId})" />
  <!-- Starlight specks -->
  <circle cx="${width - 28}" cy="10" r="0.9" fill="#e0e7ff" opacity="0.7" />
  <circle cx="${width - 14}" cy="24" r="0.8" fill="${secondary}" opacity="0.65" />
  <circle cx="12" cy="25" r="0.75" fill="#93c5fd" opacity="0.5" />
  ${icon}
  <text x="41" y="22.5" font-family="${SANS_STACK}" font-size="12.5" font-weight="700" fill="#f8fafc">${label}</text>
  <!-- Four-point star sparkle -->
  <path class="g-star" d="M${width - 17} 13 L${width - 15.6} 16.6 L${width - 12} 18 L${width - 15.6} 19.4 L${width - 17} 23 L${width - 18.4} 19.4 L${width - 22} 18 L${width - 18.4} 16.6 Z" fill="${accent}" />
</svg>`;
}

function generatePixelLinkButton(config: MixtapeConfig, kind: LinkKind): string {
  const isGithub = kind === 'github';
  const label = isGithub ? 'GITHUB' : 'WEBSITE';
  const width = isGithub ? 136 : 142;
  const height = 36;
  const accent = isGithub ? '#4ade80' : '#38bdf8';
  const icon = isGithub
    ? renderGitHubIcon(24, 10, '#f8fafc')
    : renderWebsiteIcon(24, 10, '#f8fafc');

  const animCss = config.animateReels
    ? `<style>
    @keyframes pxCursorBlink {
      0%, 49% { opacity: 1; }
      50%, 100% { opacity: 0.2; }
    }
    .px-blink { animation: pxCursorBlink 1.2s steps(1) infinite; }
  </style>`
    : '';

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-label="${label}">
  ${animCss}
  <!-- Chunky pixel-studio dark frame -->
  <rect x="1.5" y="1.5" width="${width - 3}" height="${height - 3}" rx="4" fill="#11151d" stroke="#2c374b" stroke-width="1.5" />
  <!-- Pixel accent corner notches -->
  <rect x="4" y="4" width="4" height="4" fill="${accent}" />
  <rect x="${width - 8}" y="${height - 8}" width="4" height="4" fill="${accent}" opacity="0.65" />
  <text x="11" y="22.5" font-family="${MONO_STACK}" font-size="12" font-weight="800" fill="${accent}">&gt;</text>
  ${icon}
  <text x="46" y="22.5" font-family="${MONO_STACK}" font-size="11.5" font-weight="700" letter-spacing="1.2" fill="#f8fafc">${label}</text>
  <rect class="px-blink" x="${width - 17}" y="13.5" width="5" height="10" fill="${accent}" />
</svg>`;
}

function generateSignalLinkButton(config: MixtapeConfig, kind: LinkKind): string {
  const isGithub = kind === 'github';
  const label = isGithub ? 'GITHUB' : 'WEBSITE';
  const width = isGithub ? 136 : 142;
  const height = 36;
  const accent = isGithub ? '#60a5fa' : '#38bdf8';
  const icon = isGithub
    ? renderGitHubIcon(16, 10, '#e2e8f0')
    : renderWebsiteIcon(16, 10, '#e2e8f0');

  const animCss = config.animateReels
    ? `<style>
    @keyframes sigDotPulse {
      0%, 100% { opacity: 0.45; }
      50% { opacity: 1; }
    }
    .sig-dot { animation: sigDotPulse 2.6s ease-in-out infinite; }
  </style>`
    : '';

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-label="${label}">
  ${animCss}
  <rect x="1.5" y="1.5" width="${width - 3}" height="${height - 3}" rx="10" fill="#070b18" stroke="#22355f" stroke-width="1.35" />
  <line x1="12" y1="2" x2="${width - 12}" y2="2" stroke="${accent}" stroke-opacity="0.45" stroke-width="1" />
  ${icon}
  <text x="40" y="22.5" font-family="${MONO_STACK}" font-size="11" font-weight="700" letter-spacing="1.4" fill="#f1f5f9">${label}</text>
  <circle cx="${width - 18}" cy="18" r="5.5" fill="none" stroke="#2d4780" stroke-width="1" stroke-dasharray="2 2" />
  <circle class="sig-dot" cx="${width - 18}" cy="18" r="2.5" fill="${accent}" />
</svg>`;
}

function generateCircuitLinkButton(config: MixtapeConfig, kind: LinkKind): string {
  const isGithub = kind === 'github';
  const isCyberpunk = (config.circuitStyleId || 'cyberpunk') === 'cyberpunk';
  const label = isGithub ? 'GITHUB' : 'WEBSITE';
  const width = isGithub ? 142 : 148;
  const height = 36;
  const primary = isCyberpunk ? (isGithub ? '#ff2e97' : '#42e8e0') : '#42e8e0';
  const secondary = isCyberpunk ? (isGithub ? '#42e8e0' : '#facc15') : '#42e8e0';
  const bg = isCyberpunk ? '#080614' : '#090d14';
  const gradId = `cb-btn-grad-${kind}`;
  const icon = isGithub
    ? renderGitHubIcon(20, 10, '#f4f5f9')
    : renderWebsiteIcon(20, 10, '#f4f5f9');

  const animCss = config.animateReels
    ? `<style>
    @keyframes cbPadPulse {
      0%, 100% { opacity: 0.45; }
      50% { opacity: 1; }
    }
    .cb-pad { animation: cbPadPulse 2.4s ease-in-out infinite; }
  </style>`
    : '';

  if (isCyberpunk) {
    const poly = `8,1.5 ${width - 1.5},1.5 ${width - 1.5},${height - 8} ${width - 8},${height - 1.5} 1.5,${height - 1.5} 1.5,8`;
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-label="${label}">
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

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-label="${label}">
  ${animCss}
  <rect x="1.5" y="1.5" width="${width - 3}" height="${height - 3}" rx="6" fill="${bg}" stroke="#1d4450" stroke-width="1.4" />
  <!-- PCB corner trace leads -->
  <path d="M2 10 L9 10 L13 6" fill="none" stroke="${primary}" stroke-width="1.2" opacity="0.7" />
  <path d="M${width - 2} ${height - 10} L${width - 9} ${height - 10} L${width - 13} ${height - 6}" fill="none" stroke="${primary}" stroke-width="1.2" opacity="0.7" />
  <circle cx="13" cy="6" r="1.7" fill="${primary}" />
  <circle cx="${width - 13}" cy="${height - 6}" r="1.7" fill="${primary}" opacity="0.75" />
  ${icon}
  <text x="44" y="22.5" font-family="${MONO_STACK}" font-size="11" font-weight="700" letter-spacing="1.4" fill="#f4f5f9">${label}</text>
  <!-- Solder via status LED -->
  <circle cx="${width - 18}" cy="18" r="5" fill="none" stroke="${primary}" stroke-width="1" opacity="0.55" />
  <circle class="cb-pad" cx="${width - 18}" cy="18" r="2.3" fill="${primary}" />
</svg>`;
}

export function generateThemeLinkButtons(config: MixtapeConfig): GeneratedLinkButtonsBundle {
  if (config.templateId === 'circuit') {
    return {
      'link-github.svg': generateCircuitLinkButton(config, 'github'),
      'link-website.svg': generateCircuitLinkButton(config, 'website'),
    };
  }
  if (config.templateId === 'signal') {
    return {
      'link-github.svg': generateSignalLinkButton(config, 'github'),
      'link-website.svg': generateSignalLinkButton(config, 'website'),
    };
  }
  if (config.templateId === 'pixel') {
    return {
      'link-github.svg': generatePixelLinkButton(config, 'github'),
      'link-website.svg': generatePixelLinkButton(config, 'website'),
    };
  }
  if (config.templateId === 'galaxy') {
    return {
      'link-github.svg': generateGalaxyLinkButton(config, 'github'),
      'link-website.svg': generateGalaxyLinkButton(config, 'website'),
    };
  }
  if (config.templateId === 'solar') {
    return {
      'link-github.svg': generateSolarLinkButton(config, 'github'),
      'link-website.svg': generateSolarLinkButton(config, 'website'),
    };
  }
  if (config.templateId === 'metro') {
    return {
      'link-github.svg': generateMetroLinkButton(config, 'github'),
      'link-website.svg': generateMetroLinkButton(config, 'website'),
    };
  }
  if (config.templateId === 'holo') {
    return {
      'link-github.svg': generateHoloLinkButton(config, 'github'),
      'link-website.svg': generateHoloLinkButton(config, 'website'),
    };
  }
  return {
    'link-github.svg': generateMixtapeLinkButton(config, 'github'),
    'link-website.svg': generateMixtapeLinkButton(config, 'website'),
  };
}
