import { MixtapeConfig, ThemePalette } from '../../types/studio';
import { THEME_PRESETS } from '../../config/presets';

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

function getPalette(config: MixtapeConfig): ThemePalette {
  return THEME_PRESETS[config.themeId] || THEME_PRESETS.classic;
}

const SANS_STACK =
  "-apple-system, BlinkMacSystemFont, 'Plus Jakarta Sans', 'Segoe UI', Helvetica, Arial, sans-serif";
const MONO_STACK =
  "'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace";

/**
 * Deterministic string hash for generating retro 3x3 mosaic album-cover tiles
 */
function hashSeed(input: string): number {
  let h = 2166136261;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

const ALBUM_PALETTES = [
  ['#4a7fb5', '#e5a93b', '#f3efe6', '#243447'],
  ['#6f5ca8', '#e5a93b', '#4a7fb5', '#f3efe6'],
  ['#d66b47', '#e5a93b', '#f3efe6', '#334155'],
  ['#4d9a7b', '#e5a93b', '#263646', '#f3efe6'],
  ['#c94c4c', '#f2c14e', '#4a7fb5', '#1f2937'],
  ['#3b82a6', '#67b38b', '#e5a93b', '#1e293b'],
  ['#805ad5', '#4a90c2', '#e9c46a', '#f4f1ea'],
  ['#2f6f8f', '#d97746', '#e9b949', '#f3efe6'],
];

/**
 * Generates a crisp retro geometric album-cover tile (3x3 pixel/mosaic art)
 */
function renderAlbumArtTile(
  seedStr: string,
  x: number,
  y: number,
  size: number,
  rx = 3,
  accentOverride?: string
): string {
  const h = hashSeed(seedStr || 'mixtape');
  const pal = ALBUM_PALETTES[h % ALBUM_PALETTES.length];
  const colors = accentOverride ? [accentOverride, pal[1], pal[2], pal[3]] : pal;
  const cell = size / 3;
  const clipId = `tile-${h}-${Math.round(x)}-${Math.round(y)}-${size}`;

  const rects: string[] = [];
  for (let row = 0; row < 3; row++) {
    for (let col = 0; col < 3; col++) {
      // Horizontal symmetry on outer columns gives a clean retro album badge look
      const symCol = col === 2 ? 0 : col;
      const bit = (h >> ((row * 2 + symCol) * 3)) & 3;
      const fill = colors[bit % colors.length];
      rects.push(
        `<rect x="${(x + col * cell).toFixed(2)}" y="${(y + row * cell).toFixed(
          2
        )}" width="${(cell + 0.15).toFixed(2)}" height="${(cell + 0.15).toFixed(
          2
        )}" fill="${fill}" />`
      );
    }
  }

  return `<g>
    <defs><clipPath id="${clipId}"><rect x="${x}" y="${y}" width="${size}" height="${size}" rx="${rx}" /></clipPath></defs>
    <g clip-path="url(#${clipId})">${rects.join('')}</g>
    <rect x="${x}" y="${y}" width="${size}" height="${size}" rx="${rx}" fill="none" stroke="#000000" stroke-opacity="0.18" stroke-width="0.7" />
  </g>`;
}

/**
 * Retro multi-color VU-meter spectrum palette matching the zoomed-in GENRES & EQUALIZER cards
 */
const VU_SPECTRUM_STOPS = [
  '#4a7fb5', // Steel blue
  '#5679b8', // Slate blue
  '#7462a6', // Vintage purple
  '#9c5f8c', // Plum
  '#c9684e', // Terracotta / coral
  '#df8c41', // Warm orange
  '#e5ae3e', // Retro amber gold
  '#8eb067', // Olive sage
  '#55a080', // Teal green
  '#4b8ab8', // Cool ocean blue
];

function getVuColorForRatio(ratio: number, themeId: MixtapeConfig['themeId']): string {
  if (themeId === 'studio-mono') {
    const mono = ['#1f2329', '#323741', '#4b5260', '#666e7d', '#828a99'];
    return mono[Math.min(mono.length - 1, Math.floor(ratio * mono.length))];
  }
  const idx = Math.min(
    VU_SPECTRUM_STOPS.length - 1,
    Math.max(0, Math.floor(ratio * VU_SPECTRUM_STOPS.length))
  );
  return VU_SPECTRUM_STOPS[idx];
}

/**
 * 1. Dark Cassette Deck & Tracklist Hero SVG (cassette-hero.svg)
 * Matches the exact zoomed-in Video 1 design:
 * - Outer molded dark graphite cassette shell enclosing BOTH cream paper label + bottom NOW PLAYING panel
 * - Solid Steel Blue top banner inside cream label ("SIDE A · TYPESCRIPT")
 * - Bold display name + "Greatest Hits, 2026" on left, square colorful geometric album sticker on right
 * - Dark pill cutout window with 2 animated spinning white 6-tooth reels + tape bridge
 * - Recessed NOW PLAYING footer inside cassette bottom ("▸ NOW PLAYING", track name, ★ 0 · Language, blue progress bar)
 * - Right TRACKLIST with 3-bar animated blue equalizer next to active track 01 + colorful 14x14 mini album cover tiles on every track
 * - Bottom 52-week steel-blue vertical bar chart ABOVE the divider line, with caption underneath
 */
export function generateCassetteHeroSvg(config: MixtapeConfig): string {
  const p = getPalette(config);
  const isLight = config.themeId === 'daylight-deck';
  const width = 860;
  const height = 368;

  const tracks = config.tracks.slice(0, 8);
  const activeIdx = Math.min(Math.max(0, config.nowPlayingIndex), Math.max(0, tracks.length - 1));
  const activeTrack = tracks[activeIdx] || {
    name: config.username,
    stars: config.totalStars,
    language: config.genres[0]?.name || 'Code',
    languageColor: p.spectrumColor,
  };

  const topLang = (config.genres[0]?.name || activeTrack.language || 'CODE').toUpperCase();

  // Crisp 6-tooth white cassette reel spokes centered at (0, 0)
  const reelSpokes = [0, 60, 120, 180, 240, 300]
    .map(
      (deg) =>
        `<rect x="-1.8" y="-10.6" width="3.6" height="4.8" rx="0.6" fill="#f3efe6" transform="rotate(${deg})" />`
    )
    .join('');

  // Right-hand TRACKLIST rows matching Video 1
  const trackRowsSvg = tracks
    .map((track, idx) => {
      const y = 62 + idx * 27.5;
      const isActive = idx === activeIdx;
      const numStr = String(idx + 1).padStart(2, '0');
      const displayName = truncate(track.name, 26);
      const starText = `★ ${track.stars}`;

      const activeEq = isActive
        ? `<g transform="translate(-16, -11)">
            <rect class="mini-eq-1" x="0" y="2" width="2.4" height="10" rx="0.6" fill="${p.spectrumAccent}" />
            <rect class="mini-eq-2" x="3.6" y="2" width="2.4" height="10" rx="0.6" fill="${p.spectrumAccent}" />
            <rect class="mini-eq-3" x="7.2" y="2" width="2.4" height="10" rx="0.6" fill="${p.spectrumAccent}" />
          </g>`
        : '';

      const idxFill = isActive
        ? isLight
          ? '#3b6ca1'
          : '#8fa7c2'
        : isLight
          ? '#8a8377'
          : '#5e6b7a';
      const titleFill = isActive
        ? isLight
          ? '#14171c'
          : '#ffffff'
        : isLight
          ? '#3f454e'
          : '#d5dde6';
      const starFill =
        track.stars > 0 ? (isLight ? '#b57b18' : '#e5b84b') : isLight ? '#8a8377' : '#657282';

      return `
      <g transform="translate(496, ${y})">
        ${activeEq}
        <text x="0" y="1" font-family="${MONO_STACK}" font-size="11" font-weight="600" fill="${idxFill}">${numStr}</text>
        ${renderAlbumArtTile(track.name, 24, -10.5, 14, 2.5, track.languageColor)}
        <text x="46" y="1" font-family="${SANS_STACK}" font-size="13" font-weight="${
          isActive ? '700' : '600'
        }" fill="${titleFill}">${escapeXml(displayName)}</text>
        <text x="330" y="1" text-anchor="end" font-family="${MONO_STACK}" font-size="11" fill="${starFill}">${starText}</text>
      </g>`;
    })
    .join('');

  // Bottom 52-week steel-blue vertical visualizer bars sitting ABOVE the footer divider
  const bars = config.weeklyBars.length === 52 ? config.weeklyBars : Array(52).fill(1);
  const maxBar = Math.max(1, ...bars);
  const eqLeft = 32;
  const eqWidth = 796;
  const barStep = eqWidth / 52;
  const barW = Math.max(4, barStep - 4.5);
  const baselineY = 330;

  const spectrumBarsSvg = bars
    .map((val, i) => {
      const ratio = val / maxBar;
      const h = val === 0 ? 5 : Math.max(6, Math.round(ratio * 44));
      const x = eqLeft + i * barStep;
      const fill = ratio > 0.65 ? p.spectrumAccent : p.spectrumColor;
      const opacity = val === 0 ? '0.42' : (0.68 + ratio * 0.32).toFixed(2);
      const patternIdx = i % 8;
      const delay = ((i * 0.09) % 1.8).toFixed(2);
      const animClass = config.animateReels ? `viz-bar viz-${patternIdx}` : '';
      const animStyle = config.animateReels ? ` style="animation-delay: -${delay}s"` : '';
      return `<g transform="translate(${x.toFixed(1)}, ${baselineY})"><rect class="${animClass}"${animStyle} x="0" y="-${h}" width="${barW.toFixed(
        1
      )}" height="${h}" rx="1.5" fill="${fill}" opacity="${opacity}" /></g>`;
    })
    .join('');

  const reelCss = config.animateReels
    ? `
      @keyframes spinReel {
        from { transform: rotate(0deg); }
        to { transform: rotate(360deg); }
      }
      @keyframes tapeFeed {
        from { stroke-dashoffset: 0; }
        to { stroke-dashoffset: -12; }
      }
      @keyframes progressSweep {
        0% { transform: scaleX(0.12); }
        100% { transform: scaleX(1); }
      }
      @keyframes miniEq1 {
        0%, 100% { transform: scaleY(0.35); }
        50% { transform: scaleY(1); }
      }
      @keyframes miniEq2 {
        0%, 100% { transform: scaleY(0.95); }
        50% { transform: scaleY(0.3); }
      }
      @keyframes miniEq3 {
        0%, 100% { transform: scaleY(0.5); }
        50% { transform: scaleY(0.9); }
      }
      @keyframes vizWave0 {
        0%, 100% { transform: scaleY(0.42); }
        35% { transform: scaleY(1.12); }
        70% { transform: scaleY(0.65); }
      }
      @keyframes vizWave1 {
        0%, 100% { transform: scaleY(0.75); }
        45% { transform: scaleY(0.32); }
        80% { transform: scaleY(1.18); }
      }
      @keyframes vizWave2 {
        0%, 100% { transform: scaleY(0.55); }
        30% { transform: scaleY(1.22); }
        65% { transform: scaleY(0.38); }
      }
      @keyframes vizWave3 {
        0%, 100% { transform: scaleY(1.05); }
        50% { transform: scaleY(0.36); }
      }
      @keyframes vizWave4 {
        0%, 100% { transform: scaleY(0.46); }
        40% { transform: scaleY(0.96); }
        75% { transform: scaleY(1.15); }
      }
      @keyframes vizWave5 {
        0%, 100% { transform: scaleY(0.88); }
        35% { transform: scaleY(0.4); }
        70% { transform: scaleY(1.14); }
      }
      @keyframes vizWave6 {
        0%, 100% { transform: scaleY(0.5); }
        50% { transform: scaleY(1.2); }
      }
      @keyframes vizWave7 {
        0%, 100% { transform: scaleY(0.94); }
        40% { transform: scaleY(0.48); }
        80% { transform: scaleY(1.08); }
      }
      .reel-spin {
        transform-origin: 0px 0px;
        animation: spinReel 3.6s linear infinite;
      }
      .tape-feed {
        animation: tapeFeed 1.2s linear infinite;
      }
      .progress-fill {
        transform-origin: 0px 0px;
        animation: progressSweep 16s linear infinite;
      }
      .mini-eq-1 { animation: miniEq1 0.9s ease-in-out infinite; transform-origin: 0px 12px; }
      .mini-eq-2 { animation: miniEq2 0.72s ease-in-out infinite; transform-origin: 0px 12px; }
      .mini-eq-3 { animation: miniEq3 1.05s ease-in-out infinite; transform-origin: 0px 12px; }
      .viz-bar { transform-origin: 0px 0px; }
      .viz-0 { animation: vizWave0 1.45s ease-in-out infinite; }
      .viz-1 { animation: vizWave1 1.72s ease-in-out infinite; }
      .viz-2 { animation: vizWave2 1.28s ease-in-out infinite; }
      .viz-3 { animation: vizWave3 1.9s ease-in-out infinite; }
      .viz-4 { animation: vizWave4 1.56s ease-in-out infinite; }
      .viz-5 { animation: vizWave5 1.38s ease-in-out infinite; }
      .viz-6 { animation: vizWave6 1.64s ease-in-out infinite; }
      .viz-7 { animation: vizWave7 1.82s ease-in-out infinite; }
    `
    : '';

  const footerMeta = `equalizer 52 weeks of contributions · ${config.totalContributions.toLocaleString()} total`;

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-label="${escapeXml(
    config.displayName
  )} GitHub Mixtape Cassette">
  <defs>
    <style>${reelCss}</style>
    <clipPath id="creamLabelClip">
      <rect x="52" y="42" width="356" height="148" rx="8" />
    </clipPath>
    <clipPath id="cassetteAvatarClip">
      <rect x="350" y="76" width="44" height="44" rx="5" />
    </clipPath>
    <clipPath id="pillWindowClip">
      <rect x="112" y="132" width="236" height="42" rx="21" />
    </clipPath>
  </defs>

  <!-- Outer Dark Studio Canvas -->
  <rect x="0.75" y="0.75" width="${width - 1.5}" height="${height - 1.5}" rx="10" fill="${p.deckBg}" stroke="${
    p.deckBorder
  }" stroke-width="1.5" />

  <!-- LEFT: Molded Cassette Shell enclosing Cream Label + NOW PLAYING console -->
  <g id="cassette-shell">
    <!-- Outer plastic shell -->
    <rect x="34" y="26" width="392" height="236" rx="14" fill="${p.shellColor}" stroke="${isLight ? '#bfb6a6' : '#2f3a48'}" stroke-width="1.5" />
    <rect x="40" y="32" width="380" height="224" rx="10" fill="none" stroke="${isLight ? '#d4ccbe' : '#10151c'}" stroke-width="1" opacity="0.65" />

    <!-- 4 Subtle Molded Corner Screws -->
    <g fill="${isLight ? '#d1c8b8' : '#12171e'}" stroke="${isLight ? '#a69d8e' : '#364252'}" stroke-width="1">
      <circle cx="46" cy="38" r="3.5" />
      <circle cx="414" cy="38" r="3.5" />
      <circle cx="46" cy="250" r="3.5" />
      <circle cx="414" cy="250" r="3.5" />
    </g>

    <!-- Cream Archival Paper Label -->
    <g clip-path="url(#creamLabelClip)">
      <rect x="52" y="42" width="356" height="148" fill="${p.labelBg}" />

      <!-- Solid Steel Blue Top Label Strip ("SIDE A · TYPESCRIPT") -->
      <rect x="52" y="42" width="356" height="25" fill="${p.headerBand}" />
      <!-- Tiny cassette emblem on left of banner -->
      <rect x="64" y="50" width="12" height="9" rx="1.5" fill="none" stroke="#ffffff" stroke-width="1.2" opacity="0.9" />
      <circle cx="67.5" cy="54.5" r="1.2" fill="#ffffff" />
      <circle cx="72.5" cy="54.5" r="1.2" fill="#ffffff" />
      <text x="84" y="58.5" font-family="${MONO_STACK}" font-size="10.5" font-weight="700" fill="#ffffff" letter-spacing="1.1">SIDE A · ${escapeXml(
        truncate(topLang, 16)
      )}</text>

      <!-- Display Name & Edition Subtitle on Cream Paper -->
      <text x="66" y="96" font-family="${SANS_STACK}" font-size="22" font-weight="800" fill="#15191e" letter-spacing="-0.4">${escapeXml(
        truncate(config.displayName, 20)
      )}</text>
      <text x="66" y="116" font-family="${SANS_STACK}" font-size="11.5" font-weight="500" fill="#6b7280">${escapeXml(
        truncate(config.tapeEdition, 28)
      )}</text>

      <!-- GitHub Owner Avatar on Cassette Label when synced, or Geometric Album Sticker fallback -->
      ${
        config.avatarDataUri
          ? `<g>
              <image href="${escapeXml(
                config.avatarDataUri
              )}" x="350" y="76" width="44" height="44" preserveAspectRatio="xMidYMid slice" clip-path="url(#cassetteAvatarClip)" />
              <rect x="350" y="76" width="44" height="44" rx="5" fill="none" stroke="#1b222c" stroke-opacity="0.35" stroke-width="1.2" />
            </g>`
          : renderAlbumArtTile(
              `${config.username}-${config.displayName}`,
              350,
              76,
              44,
              5,
              p.stripe3
            )
      }

      <!-- Horizontal hairline below title area -->
      <line x1="64" y1="125" x2="396" y2="125" stroke="#ded8ca" stroke-width="1" />
    </g>

    <!-- Dark Capsule Tape Window with 2 Equal Spinning White Reels & Visible Brown Outer Rings -->
    <rect x="112" y="132" width="236" height="42" rx="21" fill="#13171d" stroke="#2d3643" stroke-width="1.5" />
    <g clip-path="url(#pillWindowClip)">
      <!-- Equal-sized warm brown magnetic-tape outer rings behind both reels -->
      <circle cx="152" cy="153" r="18.5" fill="#4e301e" stroke="#6d472e" stroke-width="1.2" />
      <circle cx="152" cy="153" r="15" fill="none" stroke="#3a2315" stroke-width="0.9" opacity="0.8" />
      <circle cx="308" cy="153" r="18.5" fill="#4e301e" stroke="#6d472e" stroke-width="1.2" />
      <circle cx="308" cy="153" r="15" fill="none" stroke="#3a2315" stroke-width="0.9" opacity="0.8" />

      <!-- Center horizontal tape viewing window bridge with moving tape feed -->
      <rect x="192" y="142" width="76" height="22" rx="3" fill="#0d1116" stroke="#2c3542" stroke-width="1" />
      <line class="tape-feed" x1="200" y1="153" x2="260" y2="153" stroke="#7d563c" stroke-width="1.3" stroke-dasharray="3 3" opacity="0.75" />

      <!-- Left Equal Spinning Reel -->
      <g transform="translate(152, 153)">
        <g class="reel-spin">
          <circle cx="0" cy="0" r="11" fill="#181d24" stroke="#f3efe6" stroke-width="1.8" />
          ${reelSpokes}
          <circle cx="0" cy="0" r="4.8" fill="#101419" />
        </g>
      </g>

      <!-- Right Equal Spinning Reel -->
      <g transform="translate(308, 153)">
        <g class="reel-spin">
          <circle cx="0" cy="0" r="11" fill="#181d24" stroke="#f3efe6" stroke-width="1.8" />
          ${reelSpokes}
          <circle cx="0" cy="0" r="4.8" fill="#101419" />
        </g>
      </g>
    </g>

    <!-- Bottom Recessed NOW PLAYING Console inside Cassette Shell -->
    <rect x="52" y="200" width="356" height="50" rx="7" fill="${isLight ? '#faf7f1' : '#12171f'}" stroke="${isLight ? '#cbc2b2' : '#26303d'}" stroke-width="1" />
    <g transform="translate(64, 214)">
      <polygon points="0,0 5,3.2 0,6.4" fill="${p.spectrumAccent}" />
      <text x="10" y="6" font-family="${MONO_STACK}" font-size="8.5" font-weight="700" fill="${isLight ? '#6b655c' : '#73879c'}" letter-spacing="1.2">NOW PLAYING</text>

      <text x="0" y="23" font-family="${SANS_STACK}" font-size="13.5" font-weight="700" fill="${isLight ? '#181a1f' : '#f3f6fa'}">${escapeXml(
        truncate(activeTrack.name, 22)
      )}</text>
      <text x="332" y="22" text-anchor="end" font-family="${MONO_STACK}" font-size="10.5" font-weight="500" fill="${isLight ? '#57534e' : '#8b98a8'}">★ ${
        activeTrack.stars
      } · ${escapeXml(truncate(activeTrack.language || 'Code', 14))}</text>

      <!-- Sleek Progress Bar at bottom of NOW PLAYING panel -->
      <rect x="0" y="29" width="332" height="2.8" rx="1.4" fill="${isLight ? '#dfd8c8' : '#232c38'}" />
      <g transform="translate(0, 29)">
        <rect class="progress-fill" x="0" y="0" width="332" height="2.8" rx="1.4" fill="${p.spectrumAccent}" />
      </g>
    </g>
  </g>

  <!-- RIGHT: TRACKLIST Panel -->
  <g id="tracklist-panel">
    <text x="480" y="34" font-family="${MONO_STACK}" font-size="10.5" font-weight="700" fill="${isLight ? '#6b655c' : '#707f90'}" letter-spacing="1.6">TRACKLIST</text>
    ${trackRowsSvg}
  </g>

  <!-- BOTTOM: 52-Week Steel-Blue Vertical Bar Graph ABOVE Footer Divider -->
  <g id="bottom-equalizer">
    ${spectrumBarsSvg}
    <line x1="32" y1="${baselineY + 1}" x2="828" y2="${baselineY + 1}" stroke="${isLight ? '#d6cfc1' : '#252e3a'}" stroke-width="1" />
    <text x="32" y="349" font-family="${MONO_STACK}" font-size="10" font-weight="500" fill="${isLight ? '#5f6773' : '#6f7e90'}" letter-spacing="0.2">${escapeXml(
      footerMeta
    )}</text>
    <text x="828" y="349" text-anchor="end" font-family="${MONO_STACK}" font-size="9.5" font-weight="500" fill="${isLight ? '#7a808a' : '#525f6e'}">mixtape</text>
  </g>
</svg>`;
}

/**
 * 2. Vintage Cream J-Card "LINER NOTES" Profile Header SVG (liner-notes.svg)
 * Matches Video 1 bottom card: clean solid Steel Blue header bar, warm cream stock, crisp name, bio, inline metadata with ★ stars, right circular framed avatar
 */
export function generateLinerNotesSvg(config: MixtapeConfig): string {
  const p = getPalette(config);
  const width = 860;
  const height = 166;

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

  const avatarInner = config.avatarDataUri
    ? `<image href="${escapeXml(
        config.avatarDataUri
      )}" x="734" y="48" width="90" height="90" preserveAspectRatio="xMidYMid slice" clip-path="url(#avatarClip)" />`
    : `<g clip-path="url(#avatarClip)">
        <rect x="734" y="48" width="90" height="90" fill="#e5dfd1" />
        <circle cx="779" cy="82" r="18" fill="#2c3440" />
        <path d="M747 139 C747 114 761 104 779 104 C797 104 811 114 811 139 Z" fill="#2c3440" />
        <rect x="766" y="77" width="11" height="7" rx="2" fill="none" stroke="#f3efe6" stroke-width="1.6" />
        <rect x="781" y="77" width="11" height="7" rx="2" fill="none" stroke="#f3efe6" stroke-width="1.6" />
        <line x1="777" y1="80.5" x2="781" y2="80.5" stroke="#f3efe6" stroke-width="1.5" />
        <text x="779" y="129" text-anchor="middle" font-family="${MONO_STACK}" font-size="9.5" font-weight="700" fill="#f3efe6" opacity="0.85">${escapeXml(
          initials
        )}</text>
      </g>`;

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-label="${escapeXml(
    config.displayName
  )} Liner Notes">
  <defs>
    <clipPath id="cardClip">
      <rect x="0.75" y="0.75" width="${width - 1.5}" height="${height - 1.5}" rx="5" />
    </clipPath>
    <clipPath id="avatarClip">
      <circle cx="779" cy="93" r="44" />
    </clipPath>
  </defs>

  <g clip-path="url(#cardClip)">
    <!-- Archival Cream Paper -->
    <rect x="0" y="0" width="${width}" height="${height}" fill="${p.cardPaper}" />

    <!-- Solid Steel Blue Header Band -->
    <rect x="0" y="0" width="${width}" height="26" fill="${p.headerBand}" />
    <text x="26" y="17" font-family="${MONO_STACK}" font-size="10.5" font-weight="700" fill="#ffffff" letter-spacing="1.2">LINER NOTES</text>

    <!-- Display Name & Bio -->
    <text x="28" y="74" font-family="${SANS_STACK}" font-size="27" font-weight="800" fill="${
      p.cardInk
    }" letter-spacing="-0.5">${escapeXml(truncate(config.displayName, 36))}</text>
    <text x="28" y="101" font-family="${SANS_STACK}" font-size="14" font-weight="400" fill="${
      p.cardMuted
    }">${escapeXml(truncate(config.bio, 82))}</text>

    <!-- Inline unboxed metadata -->
    <text x="28" y="142" font-family="${MONO_STACK}" font-size="11.5" font-weight="500" fill="${
      p.cardMuted
    }">${escapeXml(truncate(metaLine, 92))}</text>

    <!-- Circular Framed Avatar -->
    ${avatarInner}
    <circle cx="779" cy="93" r="44" fill="none" stroke="${p.cardInk}" stroke-width="1.8" />
  </g>

  <rect x="0.75" y="0.75" width="${width - 1.5}" height="${height - 1.5}" rx="5" fill="none" stroke="${config.themeId === 'daylight-deck' ? p.deckBorder : '#242a32'}" stroke-width="1.2" />
</svg>`;
}

/**
 * 3. Vintage Cream J-Card "SIDE B · THE TRACKS" Repository Card SVG (tracks.svg)
 * Matches Video 2 top card: airy rows, track index, 14x14 geometric mini album tile, bold name, muted description, ★ count
 */
export function generateTracksSvg(config: MixtapeConfig): string {
  const p = getPalette(config);
  const width = 860;
  const featured = config.tracks.slice(0, 6);
  const rowHeight = 38;
  const headerOffset = 42;
  const height = Math.max(120, headerOffset + featured.length * rowHeight + 16);

  const rowsSvg = featured
    .map((track, idx) => {
      const y = headerOffset + idx * rowHeight;
      const numStr = String(idx + 1).padStart(2, '0');
      const nameStr = truncate(track.name, 26);
      const descStr = truncate(track.description, 52);
      const starStr = `★ ${track.stars}`;

      return `
      <g transform="translate(0, ${y})">
        <text x="28" y="24" font-family="${MONO_STACK}" font-size="11" font-weight="600" fill="#8b8478">${numStr}</text>
        ${renderAlbumArtTile(track.name, 56, 12.5, 15, 2.5, track.languageColor)}
        <text x="80" y="24" font-family="${SANS_STACK}" font-size="13.5" font-weight="700" fill="${
          p.cardInk
        }">${escapeXml(nameStr)}</text>
        <text x="322" y="24" font-family="${SANS_STACK}" font-size="12" font-weight="400" fill="${
          p.cardMuted
        }">${escapeXml(descStr)}</text>
        <text x="832" y="24" text-anchor="end" font-family="${MONO_STACK}" font-size="11.5" font-weight="600" fill="${
          track.stars > 0 ? p.cardInk : '#8b8478'
        }">${starStr}</text>
      </g>`;
    })
    .join('');

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-label="Side B The Tracks">
  <defs>
    <clipPath id="tracksClip">
      <rect x="0.75" y="0.75" width="${width - 1.5}" height="${height - 1.5}" rx="5" />
    </clipPath>
  </defs>

  <g clip-path="url(#tracksClip)">
    <rect x="0" y="0" width="${width}" height="${height}" fill="${p.cardPaper}" />
    <rect x="0" y="0" width="${width}" height="26" fill="${p.headerBand}" />
    <text x="26" y="17" font-family="${MONO_STACK}" font-size="10.5" font-weight="700" fill="#ffffff" letter-spacing="1.2">SIDE B · THE TRACKS</text>

    ${rowsSvg}
  </g>

  <rect x="0.75" y="0.75" width="${width - 1.5}" height="${height - 1.5}" rx="5" fill="none" stroke="${config.themeId === 'daylight-deck' ? p.deckBorder : '#242a32'}" stroke-width="1.2" />
</svg>`;
}

/**
 * 4. Track Chain Strip SVG (spine.svg)
 */
export function generateSpineSvg(config: MixtapeConfig): string {
  const isLight = config.themeId === 'daylight-deck';
  const width = 860;
  const height = 34;
  const chain =
    config.tracks
      .slice(0, 8)
      .map((t) => t.name)
      .join(' · ') || config.displayName;
  const fullChain = `${chain} · ${chain} · `;

  const animCss = config.animateSpine
    ? `
      @keyframes scrollSpine {
        0% { transform: translateX(0px); }
        100% { transform: translateX(-620px); }
      }
      .spine-marquee {
        animation: scrollSpine 26s linear infinite;
      }
    `
    : '';

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-label="Tracklist Spine">
  <defs>
    <style>${animCss}</style>
    <clipPath id="spineClip">
      <rect x="6" y="0" width="${width - 12}" height="${height}" />
    </clipPath>
  </defs>
  <rect x="0.75" y="0.75" width="${width - 1.5}" height="${height - 1.5}" rx="4" fill="${isLight ? '#ebe6dc' : '#0d1117'}" stroke="${isLight ? '#cfc6b6' : 'none'}" stroke-width="${isLight ? '1.2' : '0'}" />
  <g clip-path="url(#spineClip)">
    <text class="${
      config.animateSpine ? 'spine-marquee' : ''
    }" x="8" y="21" font-family="${MONO_STACK}" font-size="12" font-weight="600" fill="${isLight ? '#1f242b' : '#e6edf3'}" letter-spacing="0.2">${escapeXml(
    config.animateSpine ? fullChain : truncate(chain, 108)
  )}</text>
  </g>
</svg>`;
}

/**
 * 5. Vintage Cream J-Card "GENRES" (Languages) Segmented Multi-Color VU-Meter SVG (genres.svg)
 * Matches Video 2 middle card: crisp rectangular segmented VU blocks stepping smoothly from steel blue -> purple -> coral -> gold -> teal -> sky blue!
 */
export function generateGenresSvg(config: MixtapeConfig): string {
  const p = getPalette(config);
  const width = 860;
  const genres = config.genres.slice(0, 6);
  const rowHeight = 32;
  const topOffset = 46;
  const height = Math.max(120, topOffset + genres.length * rowHeight + 16);

  const maxPct = Math.max(1, ...genres.map((g) => g.percent));
  const totalBlocks = 38;
  const blockW = 10.5;
  const blockGap = 3.5;
  const trackX = 212;

  const rowsSvg = genres
    .map((genre, idx) => {
      const y = topOffset + idx * rowHeight;
      const filledCount = Math.max(
        2,
        Math.round((genre.percent / maxPct) * (totalBlocks * 0.94))
      );

      const blocksSvg = Array.from({ length: filledCount }, (_, b) => {
        const bx = trackX + b * (blockW + blockGap);
        const ratio = b / Math.max(1, totalBlocks - 1);
        const fill = getVuColorForRatio(ratio, config.themeId);
        return `<rect x="${bx.toFixed(1)}" y="3" width="${blockW}" height="14" rx="1.5" fill="${fill}" />`;
      }).join('');

      return `
      <g transform="translate(0, ${y})">
        ${renderAlbumArtTile(genre.name, 28, 3, 14, 2.5, genre.color)}
        <text x="52" y="14.5" font-family="${SANS_STACK}" font-size="13" font-weight="700" fill="${
          p.cardInk
        }">${escapeXml(truncate(genre.name, 16))}</text>

        <!-- Retro Segmented Multi-Color VU Blocks -->
        ${blocksSvg}

        <text x="832" y="14.5" text-anchor="end" font-family="${MONO_STACK}" font-size="12" font-weight="700" fill="${
          p.cardMuted
        }">${genre.percent}%</text>
      </g>`;
    })
    .join('');

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-label="Genres Language Breakdown">
  <defs>
    <clipPath id="genresClip">
      <rect x="0.75" y="0.75" width="${width - 1.5}" height="${height - 1.5}" rx="5" />
    </clipPath>
  </defs>

  <g clip-path="url(#genresClip)">
    <rect x="0" y="0" width="${width}" height="${height}" fill="${p.cardPaper}" />
    <rect x="0" y="0" width="${width}" height="26" fill="${p.headerBand}" />
    <text x="26" y="17" font-family="${MONO_STACK}" font-size="10.5" font-weight="700" fill="#ffffff" letter-spacing="1.2">GENRES</text>

    ${rowsSvg}
  </g>

  <rect x="0.75" y="0.75" width="${width - 1.5}" height="${height - 1.5}" rx="5" fill="none" stroke="${config.themeId === 'daylight-deck' ? p.deckBorder : '#242a32'}" stroke-width="1.2" />
</svg>`;
}

/**
 * 6. Vintage Cream J-Card "EQUALIZER · 26 WEEKS" Segmented Stacked EQ Bricks SVG (equalizer.svg)
 * Matches Video 2 bottom card: 26 columns of crisp stacked LED/EQ bricks on the left + ON REPEAT / LONGEST PLAY / PLAYS THIS YEAR on the right!
 */
export function generateEqualizerSvg(config: MixtapeConfig): string {
  const p = getPalette(config);
  const width = 860;
  const height = 212;

  // Use the last 26 weeks for the 26-column hi-fi graphic equalizer
  const sourceBars =
    config.weeklyBars.length === 52
      ? config.weeklyBars.slice(26)
      : Array(26).fill(1);
  const maxVal = Math.max(1, ...sourceBars);

  const chartX = 32;
  const baseLineY = 178;
  const colW = 12;
  const colGap = 4.2;
  const brickH = 6.5;
  const brickGap = 2.5;
  const maxBricks = 13;

  const stackedColsSvg = sourceBars
    .map((val, colIdx) => {
      const ratio = val / maxVal;
      // Give every column lively equalizer headroom while keeping real weekly contribution peaks prominent
      const peakBricks =
        val === 0
          ? 3 + (colIdx % 3)
          : Math.max(4, Math.min(maxBricks, Math.round(ratio * maxBricks) + 1));
      const cx = chartX + colIdx * (colW + colGap);
      const dur = (1.35 + ((colIdx * 7) % 5) * 0.22).toFixed(2);
      const delay = (-(colIdx * 0.17) % 2.4).toFixed(2);

      const bricks = Array.from({ length: peakBricks }, (_, b) => {
        const by = baseLineY - (b + 1) * brickH - b * brickGap;
        const heightRatio = b / Math.max(1, maxBricks - 1);
        const relPos = b / Math.max(1, peakBricks - 1);

        // Bottom bricks steel blue -> mid teal/green & gold -> top peaks coral/amber
        let fill = p.eqBarPrimary;
        if (config.themeId !== 'studio-mono') {
          if (heightRatio >= 0.72) fill = '#d66b47';
          else if (heightRatio >= 0.45) fill = '#e5a93b';
          else if (heightRatio >= 0.22) fill = '#55a080';
          else fill = '#4a7fb5';
        }

        // Faint unlit LED slot behind each animated brick so the column reads cleanly as bricks rise/fall
        const ghostBrick = `<rect x="${cx.toFixed(1)}" y="${by.toFixed(
          1
        )}" width="${colW}" height="${brickH}" rx="1.2" fill="#e2dccf" opacity="0.55" />`;

        if (!config.animateReels || b === 0) {
          return `${ghostBrick}<rect x="${cx.toFixed(1)}" y="${by.toFixed(
            1
          )}" width="${colW}" height="${brickH}" rx="1.2" fill="${fill}" />`;
        }

        // Assign progressive LED threshold band so bricks light bottom-to-top and decay top-to-bottom
        const band =
          relPos < 0.35
            ? 'eq-led-1'
            : relPos < 0.6
            ? 'eq-led-2'
            : relPos < 0.82
            ? 'eq-led-3'
            : 'eq-led-4';

        return `${ghostBrick}<rect class="${band}" style="animation-duration:${dur}s;animation-delay:${delay}s" x="${cx.toFixed(
          1
        )}" y="${by.toFixed(
          1
        )}" width="${colW}" height="${brickH}" rx="1.2" fill="${fill}" />`;
      }).join('');

      return bricks;
    })
    .join('');

  const eqAnimCss = config.animateReels
    ? `
      @keyframes eqBand1 {
        0%, 100% { opacity: 0.22; }
        18%, 78% { opacity: 1; }
      }
      @keyframes eqBand2 {
        0%, 16%, 84%, 100% { opacity: 0.14; }
        32%, 68% { opacity: 1; }
      }
      @keyframes eqBand3 {
        0%, 28%, 74%, 100% { opacity: 0.1; }
        42%, 60% { opacity: 1; }
      }
      @keyframes eqBand4 {
        0%, 38%, 64%, 100% { opacity: 0.08; }
        48%, 55% { opacity: 1; }
      }
      .eq-led-1 { animation: eqBand1 1.6s ease-in-out infinite; }
      .eq-led-2 { animation: eqBand2 1.6s ease-in-out infinite; }
      .eq-led-3 { animation: eqBand3 1.6s ease-in-out infinite; }
      .eq-led-4 { animation: eqBand4 1.6s ease-in-out infinite; }
    `
    : '';

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-label="Equalizer 26 Weeks Contributions">
  <defs>
    <style>${eqAnimCss}</style>
    <clipPath id="eqClip">
      <rect x="0.75" y="0.75" width="${width - 1.5}" height="${height - 1.5}" rx="5" />
    </clipPath>
  </defs>

  <g clip-path="url(#eqClip)">
    <rect x="0" y="0" width="${width}" height="${height}" fill="${p.cardPaper}" />
    <rect x="0" y="0" width="${width}" height="26" fill="${p.headerBand}" />
    <text x="26" y="17" font-family="${MONO_STACK}" font-size="10.5" font-weight="700" fill="#ffffff" letter-spacing="1.2">EQUALIZER · 26 WEEKS</text>

    <!-- Left 26-column animated segmented graphic equalizer -->
    <g id="eq-chart">
      ${stackedColsSvg}
    </g>

    <!-- Right Stacked Streak & Plays Readouts matching Video 2 -->
    <g transform="translate(520, 56)">
      <text x="0" y="10" font-family="${MONO_STACK}" font-size="9.5" font-weight="600" fill="#7d848d" letter-spacing="1">ON REPEAT</text>
      <text x="0" y="34" font-family="${SANS_STACK}" font-size="22" font-weight="800" fill="${
        p.cardInk
      }">${config.currentStreak} ${config.currentStreak === 1 ? 'day' : 'days'}</text>

      <text x="0" y="64" font-family="${MONO_STACK}" font-size="9.5" font-weight="600" fill="#7d848d" letter-spacing="1">LONGEST PLAY</text>
      <text x="0" y="88" font-family="${SANS_STACK}" font-size="22" font-weight="800" fill="${
        p.cardInk
      }">${config.longestStreak} ${config.longestStreak === 1 ? 'day' : 'days'}</text>

      <text x="0" y="118" font-family="${MONO_STACK}" font-size="9.5" font-weight="600" fill="#7d848d" letter-spacing="1">PLAYS THIS YEAR</text>
      <text x="0" y="142" font-family="${SANS_STACK}" font-size="22" font-weight="800" fill="${
        p.cardInk
      }">${config.totalContributions.toLocaleString()}</text>
    </g>
  </g>

  <rect x="0.75" y="0.75" width="${width - 1.5}" height="${height - 1.5}" rx="5" fill="none" stroke="${config.themeId === 'daylight-deck' ? p.deckBorder : '#242a32'}" stroke-width="1.2" />
</svg>`;
}

export interface GeneratedSvgBundle {
  'cassette-hero.svg': string;
  'liner-notes.svg': string;
  'tracks.svg': string;
  'spine.svg': string;
  'genres.svg': string;
  'equalizer.svg': string;
}

export function generateAllSvgs(config: MixtapeConfig): GeneratedSvgBundle {
  return {
    'cassette-hero.svg': generateCassetteHeroSvg(config),
    'liner-notes.svg': generateLinerNotesSvg(config),
    'tracks.svg': generateTracksSvg(config),
    'spine.svg': generateSpineSvg(config),
    'genres.svg': generateGenresSvg(config),
    'equalizer.svg': generateEqualizerSvg(config),
  };
}
