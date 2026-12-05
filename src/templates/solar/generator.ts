import { MixtapeConfig } from '../../types/studio';

function escapeXml(str: string): string {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function truncate(str: string, maxLen: number): string {
  const clean = (str || '').trim();
  if (clean.length <= maxLen) return clean;
  return `${clean.slice(0, Math.max(0, maxLen - 1)).trimEnd()}…`;
}

function wrapTwoLines(str: string, maxCharsPerLine: number): [string, string] {
  const clean = (str || '').trim();
  if (clean.length <= maxCharsPerLine) return [clean, ''];
  const splitIdx = clean.lastIndexOf(' ', maxCharsPerLine);
  if (splitIdx > Math.floor(maxCharsPerLine * 0.45)) {
    const line1 = clean.slice(0, splitIdx).trim();
    const rest = clean.slice(splitIdx + 1).trim();
    return [line1, truncate(rest, maxCharsPerLine)];
  }
  return [clean.slice(0, maxCharsPerLine), truncate(clean.slice(maxCharsPerLine), maxCharsPerLine)];
}

function hashSeed(input: string): number {
  let h = 2166136261;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

const SANS_STACK =
  "-apple-system, BlinkMacSystemFont, 'Plus Jakarta Sans', 'Segoe UI', Helvetica, Arial, sans-serif";
const MONO_STACK =
  "'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace";

function renderSolarPortraitFallback(cx: number, cy: number, r: number, initials: string): string {
  const s = r / 38;
  return `<g transform="translate(${cx}, ${cy}) scale(${s.toFixed(3)})">
    <circle cx="0" cy="0" r="40" fill="#dbe6f2" />
    <circle cx="0" cy="-7" r="15" fill="#d4a373" />
    <path d="M-16 -9 C-16 -24 -7 -28 0 -28 C8 -28 16 -23 16 -9 C13 -16 7 -18 0 -18 C-7 -18 -13 -15 -16 -9 Z" fill="#1e2430" />
    <path d="M-28 38 C-28 16 -15 9 0 9 C15 9 28 16 28 38 Z" fill="#2b425c" />
    <rect x="-11" y="-10" width="9" height="6" rx="1.8" fill="#ffffff" fill-opacity="0.25" stroke="#181c24" stroke-width="1.5" />
    <rect x="2" y="-10" width="9" height="6" rx="1.8" fill="#ffffff" fill-opacity="0.25" stroke="#181c24" stroke-width="1.5" />
    <line x1="-2" y1="-7.5" x2="2" y2="-7.5" stroke="#181c24" stroke-width="1.4" />
    <text x="0" y="28" text-anchor="middle" font-family="${MONO_STACK}" font-size="8.5" font-weight="700" fill="#e2e8f0" opacity="0.85">${escapeXml(
      initials
    )}</text>
  </g>`;
}

interface SolarPalette {
  isAtlas: boolean;
  heroBg: string;
  heroBorder: string;
  cardBg: string;
  cardBorder: string;
  divider: string;
  starFill: string;
  orbitRing: string;
  sunGlowA: string;
  sunGlowB: string;
  sunRing: string;
  sunRingInner: string;
  sunRingOuter: string;
  accent: string;
  inkPrimary: string;
  inkSecondary: string;
  inkBody: string;
  inkMuted: string;
  inkSubtle: string;
  planetRingStroke: string;
  planetStroke: string;
  moonHalo: string;
  moonCore: string;
  trackBg: string;
  levelColors: [string, string, string, string, string];
}

function getSolarPalette(config: MixtapeConfig): SolarPalette {
  const isAtlas = config.solarStyleId === 'observatory-chart';
  if (isAtlas) {
    return {
      isAtlas: true,
      heroBg: '#f4efe2',
      heroBorder: '#cfc4ad',
      cardBg: '#faf7ef',
      cardBorder: '#d6ccb6',
      divider: '#e3dac8',
      starFill: '#64748b',
      orbitRing: '#b5b0a2',
      sunGlowA: '#d99a38',
      sunGlowB: '#b87324',
      sunRing: '#b87324',
      sunRingInner: '#d99a38',
      sunRingOuter: '#9a5b18',
      accent: '#a8641c',
      inkPrimary: '#162033',
      inkSecondary: '#2d3b52',
      inkBody: '#4b5a72',
      inkMuted: '#637186',
      inkSubtle: '#7b8799',
      planetRingStroke: '#475569',
      planetStroke: '#162033',
      moonHalo: '#64748b',
      moonCore: '#1e293b',
      trackBg: '#e6dfd0',
      levelColors: ['#e8e1d1', '#cbd5e1', '#64748b', '#c6832c', '#9a5414'],
    };
  }
  return {
    isAtlas: false,
    heroBg: '#070a14',
    heroBorder: '#1b2438',
    cardBg: '#0a0f1c',
    cardBorder: '#1e293b',
    divider: '#182235',
    starFill: '#e2e8f0',
    orbitRing: '#1e293b',
    sunGlowA: '#fde047',
    sunGlowB: '#f59e0b',
    sunRing: '#fbbf24',
    sunRingInner: '#fde047',
    sunRingOuter: '#f59e0b',
    accent: '#fbbf24',
    inkPrimary: '#ffffff',
    inkSecondary: '#e2e8f0',
    inkBody: '#94a3b8',
    inkMuted: '#64748b',
    inkSubtle: '#475569',
    planetRingStroke: '#e2e8f0',
    planetStroke: '#ffffff',
    moonHalo: '#94a3b8',
    moonCore: '#e2e8f0',
    trackBg: '#141c2f',
    levelColors: ['#131a2c', '#1e3358', '#3b6ea5', '#f59e0b', '#fde047'],
  };
}

/**
 * 1. Animated Solar System Orrery Hero SVG (solar-hero.svg)
 * Central glowing sun = GitHub owner avatar, orbiting planets = languages (with upright counter-rotated labels),
 * orbiting moons = projects/repositories.
 */
export function generateSolarHeroSvg(config: MixtapeConfig): string {
  const pal = getSolarPalette(config);
  const width = 860;
  const height = 402;
  const cx = 430;
  const cy = 202;

  const initials =
    config.displayName
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((w) => w[0]?.toUpperCase() || '')
      .join('') || 'UK';

  // Deterministic deep-space starfield
  const stars: string[] = [];
  for (let i = 0; i < 58; i++) {
    const h = hashSeed(`${config.username}-star-${i}`);
    const sx = 24 + (h % (width - 48));
    const sy = 26 + ((h >> 8) % (height - 56));
    const sr = i % 7 === 0 ? 1.5 : i % 3 === 0 ? 1.1 : 0.8;
    const op = i % 5 === 0 ? (pal.isAtlas ? '0.45' : '0.75') : pal.isAtlas ? '0.24' : '0.35';
    const twinkle = config.animateReels && i % 6 === 0 ? ' star-twinkle' : '';
    const delay =
      config.animateReels && i % 6 === 0
        ? ` style="animation-delay: -${((i * 0.43) % 3.5).toFixed(2)}s"`
        : '';
    stars.push(
      `<circle class="${twinkle.trim()}"${delay} cx="${sx}" cy="${sy}" r="${sr}" fill="${pal.starFill}" opacity="${op}" />`
    );
  }

  // Up to 4 orbiting language planets on concentric rings
  const planetsData = config.genres.slice(0, 4);
  const planetOrbits = [
    { r: 74, size: 10.5, dur: 22, delay: -6, ringed: true },
    { r: 112, size: 8.5, dur: 30, delay: -2, ringed: false },
    { r: 146, size: 7.5, dur: 38, delay: -24, ringed: false },
    { r: 146, size: 6.2, dur: 38, delay: -5, ringed: false },
  ];

  const planetsSvg = planetsData
    .map((g, idx) => {
      const o = planetOrbits[idx];
      const durStr = `${o.dur}s`;
      const delayStr = `${o.delay}s`;
      const label = `${truncate(g.name, 12)} ${g.percent}%`;
      const orbitStyle = config.animateReels
        ? `style="animation-duration:${durStr};animation-delay:${delayStr}"`
        : `transform="rotate(${idx * 95 + 25})"`;
      const counterStyle = config.animateReels
        ? `style="animation-duration:${durStr};animation-delay:${delayStr}"`
        : `transform="rotate(${-(idx * 95 + 25)})"`;

      return `
      <g transform="translate(${cx}, ${cy})">
        <g class="${config.animateReels ? 'orbit-ccw' : ''}" ${orbitStyle}>
          <g transform="translate(${o.r}, 0)">
            <g class="${config.animateReels ? 'counter-ccw' : ''}" ${counterStyle}>
              <!-- Planet glow halo -->
              <circle cx="0" cy="0" r="${(o.size + 4.5).toFixed(1)}" fill="${escapeXml(
                g.color
              )}" opacity="${pal.isAtlas ? '0.16' : '0.22'}" />
              ${
                o.ringed
                  ? `<ellipse cx="0" cy="0" rx="${(o.size + 6.5).toFixed(
                      1
                    )}" ry="4.5" fill="none" stroke="${pal.planetRingStroke}" stroke-opacity="0.55" stroke-width="1.2" transform="rotate(-18)" />`
                  : ''
              }
              <circle cx="0" cy="0" r="${o.size}" fill="${escapeXml(
                g.color
              )}" stroke="${pal.planetStroke}" stroke-opacity="${pal.isAtlas ? '0.35' : '0.45'}" stroke-width="1" />
              <text x="0" y="${(o.size + 13).toFixed(
                1
              )}" text-anchor="middle" font-family="${MONO_STACK}" font-size="9.5" font-weight="700" fill="${pal.inkSecondary}">${escapeXml(
        label
      )}</text>
            </g>
          </g>
        </g>
      </g>`;
    })
    .join('');

  // Up to 5 orbiting repository moons on outer & intermediate orbital tracks
  const moonsData = config.tracks.slice(0, 5);
  const moonOrbits = [
    { r: 174, dur: 46, delay: -32 },
    { r: 174, dur: 46, delay: -18 },
    { r: 174, dur: 46, delay: -5 },
    { r: 112, dur: 30, delay: -17 },
    { r: 146, dur: 38, delay: -14 },
  ];

  const moonsSvg = moonsData
    .map((track, idx) => {
      const m = moonOrbits[idx];
      const durStr = `${m.dur}s`;
      const delayStr = `${m.delay}s`;
      const name = truncate(track.name, 18);
      const orbitStyle = config.animateReels
        ? `style="animation-duration:${durStr};animation-delay:${delayStr}"`
        : `transform="rotate(${idx * 72 + 120})"`;
      const counterStyle = config.animateReels
        ? `style="animation-duration:${durStr};animation-delay:${delayStr}"`
        : `transform="rotate(${-(idx * 72 + 120)})"`;

      return `
      <g transform="translate(${cx}, ${cy})">
        <g class="${config.animateReels ? 'orbit-ccw' : ''}" ${orbitStyle}>
          <g transform="translate(${m.r}, 0)">
            <g class="${config.animateReels ? 'counter-ccw' : ''}" ${counterStyle}>
              <circle cx="0" cy="0" r="6" fill="${pal.moonHalo}" opacity="0.16" />
              <circle cx="0" cy="0" r="3.2" fill="${pal.moonCore}" stroke="${escapeXml(
                track.languageColor || '#94a3b8'
              )}" stroke-width="1.2" />
              <text x="0" y="13.5" text-anchor="middle" font-family="${MONO_STACK}" font-size="8.5" font-weight="500" fill="${pal.inkBody}">${escapeXml(
        name
      )}</text>
            </g>
          </g>
        </g>
      </g>`;
    })
    .join('');

  const sunAvatar = config.avatarDataUri
    ? `<image href="${escapeXml(config.avatarDataUri)}" x="${cx - 28}" y="${
        cy - 28
      }" width="56" height="56" preserveAspectRatio="xMidYMid slice" clip-path="url(#solarSunClip)" />`
    : `<g clip-path="url(#solarSunClip)">
        ${renderSolarPortraitFallback(cx, cy, 28, initials)}
      </g>`;

  const animCss = config.animateReels
    ? `
      @keyframes orbitCCW {
        from { transform: rotate(0deg); }
        to { transform: rotate(-360deg); }
      }
      @keyframes counterCCW {
        from { transform: rotate(0deg); }
        to { transform: rotate(360deg); }
      }
      @keyframes sunBreathe {
        0%, 100% { opacity: 0.55; transform: scale(1); }
        50% { opacity: 0.9; transform: scale(1.08); }
      }
      @keyframes starTwinkle {
        0%, 100% { opacity: 0.25; }
        50% { opacity: 0.95; }
      }
      .orbit-ccw {
        transform-origin: 0px 0px;
        animation: orbitCCW 30s linear infinite;
      }
      .counter-ccw {
        transform-origin: 0px 0px;
        animation: counterCCW 30s linear infinite;
      }
      .sun-corona {
        transform-origin: 0px 0px;
        animation: sunBreathe 4.2s ease-in-out infinite;
      }
      .star-twinkle {
        animation: starTwinkle 3.2s ease-in-out infinite;
      }
    `
    : '';

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-label="${escapeXml(
    config.displayName
  )} Solar System">
  <defs>
    <style>${animCss}</style>
    <radialGradient id="sunGlow" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="${pal.sunGlowA}" stop-opacity="${pal.isAtlas ? '0.45' : '0.65'}" />
      <stop offset="45%" stop-color="${pal.sunGlowB}" stop-opacity="${pal.isAtlas ? '0.2' : '0.28'}" />
      <stop offset="100%" stop-color="${pal.sunGlowB}" stop-opacity="0" />
    </radialGradient>
    <clipPath id="solarCanvasClip">
      <rect x="1.5" y="1.5" width="${width - 3}" height="${height - 3}" rx="12" />
    </clipPath>
    <clipPath id="solarSunClip">
      <circle cx="${cx}" cy="${cy}" r="28" />
    </clipPath>
  </defs>

  <g clip-path="url(#solarCanvasClip)">
    <!-- Orrery Canvas -->
    <rect x="0" y="0" width="${width}" height="${height}" fill="${pal.heroBg}" />

    <!-- Starfield -->
    <g>${stars.join('')}</g>

    <!-- Header Label -->
    <text x="26" y="30" font-family="${MONO_STACK}" font-size="9.5" font-weight="700" fill="${pal.inkMuted}" letter-spacing="1.6">SOLAR SYSTEM  ·  @${escapeXml(
      config.username.toUpperCase()
    )}</text>

    <!-- Concentric Orbital Rings -->
    <g fill="none" stroke="${pal.orbitRing}" stroke-width="1">
      <circle cx="${cx}" cy="${cy}" r="74" stroke-dasharray="3 4" opacity="0.85" />
      <circle cx="${cx}" cy="${cy}" r="112" stroke-dasharray="3 4" opacity="0.75" />
      <circle cx="${cx}" cy="${cy}" r="146" stroke-dasharray="3 4" opacity="0.65" />
      <circle cx="${cx}" cy="${cy}" r="174" stroke-dasharray="2 5" opacity="0.5" />
    </g>

    <!-- Orbiting Moons (Projects) -->
    ${moonsSvg}

    <!-- Orbiting Planets (Languages) -->
    ${planetsSvg}

    <!-- Central Glowing Sun = GitHub Owner -->
    <g transform="translate(${cx}, ${cy})">
      <circle class="${config.animateReels ? 'sun-corona' : ''}" cx="0" cy="0" r="56" fill="url(#sunGlow)" />
      <circle cx="0" cy="0" r="32" fill="${pal.heroBg}" stroke="${pal.sunRing}" stroke-width="2.4" />
    </g>
    ${sunAvatar}
    <circle cx="${cx}" cy="${cy}" r="28" fill="none" stroke="${pal.sunRingInner}" stroke-opacity="0.65" stroke-width="1.2" />

    <!-- Bottom Legend -->
    <text x="26" y="382" font-family="${MONO_STACK}" font-size="9" fill="${pal.inkSubtle}">solar-system</text>
    <text x="834" y="382" text-anchor="end" font-family="${MONO_STACK}" font-size="9" fill="${pal.inkMuted}">sun = you  ·  planets = languages  ·  moons = repos</text>
  </g>

  <rect x="1.5" y="1.5" width="${width - 3}" height="${height - 3}" rx="12" fill="none" stroke="${pal.heroBorder}" stroke-width="1.5" />
</svg>`;
}

/**
 * 2. "THE SUN" Profile Card SVG (solar-sun.svg)
 */
export function generateSolarSunSvg(config: MixtapeConfig): string {
  const pal = getSolarPalette(config);
  const width = 860;
  const height = 162;

  const metaParts: string[] = [];
  if (config.location.trim()) metaParts.push(config.location.trim());
  if (config.role.trim()) metaParts.push(config.role.trim());
  metaParts.push(`${config.followers.toLocaleString()} followers`);
  metaParts.push(`${config.repoCount.toLocaleString()} repositories`);
  metaParts.push(`★ ${config.totalStars.toLocaleString()} stars`);
  const metaLine = metaParts.join('  ·  ');

  const initials =
    config.displayName
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((w) => w[0]?.toUpperCase() || '')
      .join('') || 'UK';

  const avatarContent = config.avatarDataUri
    ? `<image href="${escapeXml(
        config.avatarDataUri
      )}" x="742" y="41" width="80" height="80" preserveAspectRatio="xMidYMid slice" clip-path="url(#solarProfAvatar)" />`
    : `<g clip-path="url(#solarProfAvatar)">
        ${renderSolarPortraitFallback(782, 81, 40, initials)}
      </g>`;

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-label="${escapeXml(
    config.displayName
  )} The Sun">
  <defs>
    <radialGradient id="sunCardGlow" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="${pal.sunRing}" stop-opacity="${pal.isAtlas ? '0.22' : '0.32'}" />
      <stop offset="100%" stop-color="${pal.sunRing}" stop-opacity="0" />
    </radialGradient>
    <clipPath id="solarSunCardClip">
      <rect x="1.5" y="1.5" width="${width - 3}" height="${height - 3}" rx="10" />
    </clipPath>
    <clipPath id="solarProfAvatar">
      <circle cx="782" cy="81" r="40" />
    </clipPath>
  </defs>

  <g clip-path="url(#solarSunCardClip)">
    <rect x="0" y="0" width="${width}" height="${height}" fill="${pal.cardBg}" />
    <circle cx="782" cy="81" r="76" fill="url(#sunCardGlow)" />

    <text x="28" y="34" font-family="${MONO_STACK}" font-size="9.5" font-weight="700" fill="${pal.accent}" letter-spacing="1.6">THE SUN</text>

    <text x="28" y="70" font-family="${SANS_STACK}" font-size="27" font-weight="800" fill="${pal.inkPrimary}" letter-spacing="-0.4">${escapeXml(
      truncate(config.displayName, 34)
    )}</text>
    <text x="28" y="96" font-family="${SANS_STACK}" font-size="13.5" font-weight="400" fill="${pal.inkBody}">${escapeXml(
      truncate(config.bio, 80)
    )}</text>

    <line x1="28" y1="117" x2="708" y2="117" stroke="${pal.divider}" stroke-width="1" />
    <text x="28" y="139" font-family="${MONO_STACK}" font-size="11" font-weight="500" fill="${pal.inkMuted}">${escapeXml(
      truncate(metaLine, 88)
    )}</text>

    <!-- Glowing Golden Sun-Ringed Avatar -->
    ${avatarContent}
    <circle cx="782" cy="81" r="40" fill="none" stroke="${pal.sunRing}" stroke-width="2.5" />
    <circle cx="782" cy="81" r="45" fill="none" stroke="${pal.sunRingOuter}" stroke-opacity="0.35" stroke-width="1.2" stroke-dasharray="3 3" />
  </g>

  <rect x="1.5" y="1.5" width="${width - 3}" height="${height - 3}" rx="10" fill="none" stroke="${pal.cardBorder}" stroke-width="1.5" />
</svg>`;
}

/**
 * 3. 2x2 Grid of "MOON 01".."MOON 04" Cards (solar-moons.svg)
 */
export function generateSolarMoonsSvg(config: MixtapeConfig): string {
  const pal = getSolarPalette(config);
  const width = 860;
  const featured = config.tracks.slice(0, 4);
  const rows = Math.max(1, Math.ceil(featured.length / 2));
  const pad = 2;
  const gap = 16;
  const cardW = (width - pad * 2 - gap) / 2;
  const cardH = 138;
  const height = rows * cardH + (rows - 1) * gap + pad * 2;

  const cardsSvg = featured
    .map((track, idx) => {
      const col = idx % 2;
      const row = Math.floor(idx / 2);
      const x = pad + col * (cardW + gap);
      const y = pad + row * (cardH + gap);
      const [line1, line2] = wrapTwoLines(track.description, 48);

      return `
      <g transform="translate(${x}, ${y})">
        <rect x="0" y="0" width="${cardW}" height="${cardH}" rx="10" fill="${pal.cardBg}" stroke="${pal.cardBorder}" stroke-width="1.5" />

        <circle cx="24" cy="24" r="3.5" fill="${escapeXml(track.languageColor || pal.accent)}" />
        <text x="35" y="27.5" font-family="${MONO_STACK}" font-size="9.5" font-weight="700" fill="${pal.accent}" letter-spacing="1.4">MOON 0${
          idx + 1
        }</text>
        <text x="${cardW - 20}" y="27" text-anchor="end" font-size="11" fill="${pal.inkMuted}">☾</text>

        <text x="20" y="54" font-family="${SANS_STACK}" font-size="15.5" font-weight="800" fill="${pal.inkPrimary}">${escapeXml(
          truncate(track.name, 33)
        )}</text>

        <text x="20" y="75" font-family="${SANS_STACK}" font-size="11.5" font-weight="400" fill="${pal.inkBody}">${escapeXml(
          line1
        )}</text>
        ${
          line2
            ? `<text x="20" y="92" font-family="${SANS_STACK}" font-size="11.5" font-weight="400" fill="${pal.inkBody}">${escapeXml(
                line2
              )}</text>`
            : ''
        }

        <line x1="20" y1="106" x2="${cardW - 20}" y2="106" stroke="${pal.divider}" stroke-width="1" />

        <text x="20" y="124" font-family="${MONO_STACK}" font-size="10.5" font-weight="600" fill="${pal.inkMuted}">★ ${
          track.stars
        }</text>
        <circle cx="72" cy="120" r="3.8" fill="${escapeXml(track.languageColor || '#38bdf8')}" />
        <text x="82" y="124" font-family="${MONO_STACK}" font-size="10.5" font-weight="600" fill="${pal.inkSecondary}">${escapeXml(
          truncate(track.language, 16)
        )}</text>
      </g>`;
    })
    .join('');

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-label="Solar System Moons">
  ${cardsSvg}
</svg>`;
}

/**
 * 4. "PLANETS" Language Breakdown Card SVG (solar-planets.svg)
 */
export function generateSolarPlanetsSvg(config: MixtapeConfig): string {
  const pal = getSolarPalette(config);
  const width = 860;
  const genres = config.genres.slice(0, 6);
  const rowH = 34;
  const topOffset = 52;
  const height = Math.max(130, topOffset + genres.length * rowH + 18);
  const maxPct = Math.max(1, ...genres.map((g) => g.percent));
  const trackX = 204;
  const trackW = 568;

  const rowsSvg = genres
    .map((g, idx) => {
      const y = topOffset + idx * rowH;
      const fillW = Math.max(18, Math.round((g.percent / maxPct) * (trackW * 0.94)));

      return `
      <g transform="translate(0, ${y})">
        <circle cx="34" cy="8.5" r="7.5" fill="${escapeXml(g.color)}" opacity="0.2" />
        <circle cx="34" cy="8.5" r="4.8" fill="${escapeXml(g.color)}" />
        <text x="50" y="13" font-family="${SANS_STACK}" font-size="13" font-weight="700" fill="${pal.inkPrimary}">${escapeXml(
          truncate(g.name, 16)
        )}</text>

        <rect x="${trackX}" y="3.5" width="${trackW}" height="9.5" rx="4.75" fill="${pal.trackBg}" />
        <rect x="${trackX}" y="3.5" width="${fillW}" height="9.5" rx="4.75" fill="${escapeXml(
          g.color
        )}" />

        <text x="830" y="13" text-anchor="end" font-family="${MONO_STACK}" font-size="12" font-weight="700" fill="${pal.inkSecondary}">${
          g.percent
        }%</text>
      </g>`;
    })
    .join('');

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-label="Solar System Planets">
  <rect x="1.5" y="1.5" width="${width - 3}" height="${height - 3}" rx="10" fill="${pal.cardBg}" stroke="${pal.cardBorder}" stroke-width="1.5" />
  <text x="28" y="32" font-family="${MONO_STACK}" font-size="9.5" font-weight="700" fill="${pal.accent}" letter-spacing="1.6">PLANETS</text>
  ${rowsSvg}
</svg>`;
}

/**
 * 5. "ORBIT LOG · 26 WEEKS" Cosmic Heatmap & Orbit Streaks SVG (solar-orbit-log.svg)
 */
export function generateSolarOrbitLogSvg(config: MixtapeConfig): string {
  const pal = getSolarPalette(config);
  const width = 860;
  const height = 212;

  const recent26 =
    config.weeklyBars.length === 52 ? config.weeklyBars.slice(26) : Array(26).fill(1);
  const maxWeek = Math.max(1, ...recent26);

  const cellSize = 12;
  const cellGap = 4;
  const startX = 28;
  const startY = 56;

  // Deep-space night blue -> cerulean -> glowing solar amber/gold peaks (or archival atlas tones)
  const levelColors = pal.levelColors;
  const cells: string[] = [];

  for (let col = 0; col < 26; col++) {
    const weekVal = recent26[col] || 0;
    const weekRatio = weekVal / maxWeek;

    for (let row = 0; row < 7; row++) {
      const seed = hashSeed(`${config.username}-solar-${col}-${row}`);
      let level = 0;
      if (weekVal > 0) {
        const threshold = (seed % 100) / 100;
        if (threshold < Math.min(0.92, 0.22 + weekRatio * 0.72)) {
          const intensity = weekRatio * 0.75 + ((seed >> 4) % 100) / 300;
          if (intensity > 0.8) level = 4;
          else if (intensity > 0.56) level = 3;
          else if (intensity > 0.34) level = 2;
          else level = 1;
        }
      }

      const cx = startX + col * (cellSize + cellGap);
      const cy = startY + row * (cellSize + cellGap);
      const isPeak = level >= 3;
      const pulseClass = config.animateReels && isPeak ? 'orbit-glow' : '';
      const delay = isPeak
        ? ` style="animation-delay: -${((col * 0.19 + row * 0.33) % 3).toFixed(2)}s"`
        : '';

      cells.push(
        `<rect class="${pulseClass}"${delay} x="${cx}" y="${cy}" width="${cellSize}" height="${cellSize}" rx="2.5" fill="${levelColors[level]}" />`
      );
    }
  }

  const animCss = config.animateReels
    ? `
      @keyframes orbitCellGlow {
        0%, 100% { opacity: 0.72; }
        50% { opacity: 1; }
      }
      .orbit-glow {
        animation: orbitCellGlow 2.8s ease-in-out infinite;
      }
    `
    : '';

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-label="Orbit Log 26 Weeks">
  <defs>
    <style>${animCss}</style>
  </defs>

  <rect x="1.5" y="1.5" width="${width - 3}" height="${height - 3}" rx="10" fill="${pal.cardBg}" stroke="${pal.cardBorder}" stroke-width="1.5" />
  <text x="28" y="32" font-family="${MONO_STACK}" font-size="9.5" font-weight="700" fill="${pal.accent}" letter-spacing="1.6">ORBIT LOG  ·  26 WEEKS</text>

  <!-- 26x7 Cosmic Contribution Heatmap -->
  <g id="solar-grid">
    ${cells.join('')}
  </g>

  <line x1="478" y1="50" x2="478" y2="178" stroke="${pal.divider}" stroke-width="1" />

  <!-- Right Stacked Orbital Metrics -->
  <g transform="translate(516, 52)">
    <text x="0" y="10" font-family="${MONO_STACK}" font-size="9.5" font-weight="600" fill="${pal.inkMuted}" letter-spacing="1.1">DAYS IN ORBIT</text>
    <text x="0" y="34" font-family="${SANS_STACK}" font-size="22" font-weight="800" fill="${pal.inkPrimary}">${config.currentStreak} ${
      config.currentStreak === 1 ? 'day' : 'days'
    }</text>

    <text x="0" y="66" font-family="${MONO_STACK}" font-size="9.5" font-weight="600" fill="${pal.inkMuted}" letter-spacing="1.1">LONGEST ORBIT</text>
    <text x="0" y="90" font-family="${SANS_STACK}" font-size="22" font-weight="800" fill="${pal.inkPrimary}">${config.longestStreak} ${
      config.longestStreak === 1 ? 'day' : 'days'
    }</text>

    <text x="0" y="122" font-family="${MONO_STACK}" font-size="9.5" font-weight="600" fill="${pal.inkMuted}" letter-spacing="1.1">REVOLUTIONS THIS YEAR</text>
    <text x="0" y="146" font-family="${SANS_STACK}" font-size="22" font-weight="800" fill="${pal.inkPrimary}">${config.totalContributions.toLocaleString()}</text>
  </g>
</svg>`;
}

export interface GeneratedSolarBundle {
  'solar-hero.svg': string;
  'solar-sun.svg': string;
  'solar-moons.svg': string;
  'solar-planets.svg': string;
  'solar-orbit-log.svg': string;
}

export function generateAllSolarSvgs(config: MixtapeConfig): GeneratedSolarBundle {
  return {
    'solar-hero.svg': generateSolarHeroSvg(config),
    'solar-sun.svg': generateSolarSunSvg(config),
    'solar-moons.svg': generateSolarMoonsSvg(config),
    'solar-planets.svg': generateSolarPlanetsSvg(config),
    'solar-orbit-log.svg': generateSolarOrbitLogSvg(config),
  };
}
