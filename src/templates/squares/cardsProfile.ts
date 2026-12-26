import { MixtapeConfig } from '../../types/studio';
import {
  cleanDomain,
  escapeXml,
  hashSeed,
  MONO_STACK,
  SANS_STACK,
  truncate,
  wrapAllLines,
} from '../shared/svgUtils';
import { renderSquareGridPortrait, renderStackToolIcon } from './icons';
import { buildSquaresAnimationStyle, getSquaresPalette } from './palette';
import { renderPixelNameMatrix } from './pixelFont';

/**
 * 1. Header Card (squares-hero.svg) — 1280x420
 */
export function generateSquaresHeroSvg(config: MixtapeConfig): string {
  const pal = getSquaresPalette(config);
  const width = 1280;
  const height = 420;
  const animCss = buildSquaresAnimationStyle(config.animateReels);

  const nameMatrix = renderPixelNameMatrix({
    x: 422,
    y: 66,
    width: 800,
    name: config.displayName || config.username || 'Developer',
    username: config.username,
    pal,
    animate: config.animateReels,
  });

  const roleText = truncate(config.role || 'Full Stack Developer', 74);
  const locationText = truncate(config.location || 'Earth', 44);
  const bioLines = wrapAllLines(config.bio || '', 72);
  const domain = cleanDomain(config.website);

  const metaChips: string[] = [];
  if (config.username) metaChips.push(`@${truncate(config.username, 24)}`);
  if (locationText) metaChips.push(locationText);
  if (domain) metaChips.push(truncate(domain, 34));

  const roleY = Math.max(222, nameMatrix.bottomY + 34);
  const bioBottomY = roleY + 32 + Math.max(0, bioLines.length - 1) * 23;
  const extraH = Math.max(
    Math.max(0, bioLines.length - 2) * 24,
    Math.max(0, bioBottomY + 28 - 350)
  );
  const dividerY = 350 + extraH;
  const finalHeight = height + extraH;

  const portraitSvg = renderSquareGridPortrait({
    x: 48,
    y: Math.round((finalHeight - 320) / 2),
    size: 320,
    avatarDataUri: config.avatarDataUri,
    username: config.username,
    pal,
    animate: config.animateReels,
  });

  // Subtle bottom-right square accent motif
  const accentStrip = [0, 1, 2, 3, 4]
    .map(
      (lvl, i) =>
        `<rect x="${1144 + i * 18}" y="${370 + extraH}" width="12" height="12" rx="2.5" fill="${pal.squares[lvl]}" />`
    )
    .join('');

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${finalHeight}" viewBox="0 0 ${width} ${finalHeight}" role="img" aria-label="${escapeXml(
    config.displayName || config.username
  )} contribution square header">
  ${animCss}
  <rect x="1" y="1" width="${width - 2}" height="${finalHeight - 2}" rx="16" fill="${pal.cardBg}" stroke="${pal.border}" stroke-width="2" />
  ${portraitSvg}
  ${nameMatrix.svg}
  <text x="422" y="${roleY}" font-family="${SANS_STACK}" font-size="23" font-weight="700" fill="${pal.textPrimary}">${escapeXml(
    roleText
  )}</text>
  ${bioLines
    .filter(Boolean)
    .map(
      (line, idx) =>
        `<text x="422" y="${roleY + 32 + idx * 23}" font-family="${SANS_STACK}" font-size="16" font-weight="500" fill="${pal.textSecondary}">${escapeXml(
          line
        )}</text>`
    )
    .join('\n  ')}
  <line x1="422" y1="${dividerY}" x2="1224" y2="${dividerY}" stroke="${pal.border}" stroke-width="1.5" />
  <rect x="422" y="${369 + extraH}" width="12" height="12" rx="2.5" fill="${pal.squares[3]}" />
  <text x="444" y="${380 + extraH}" font-family="${MONO_STACK}" font-size="13.5" font-weight="600" fill="${pal.textSecondary}">${escapeXml(
    metaChips.join('  ·  ')
  )}</text>
  ${accentStrip}
</svg>`;
}

/**
 * 2. About / Git Log Graph Card (squares-about.svg) — 1280x316
 */
export function generateSquaresAboutSvg(config: MixtapeConfig): string {
  const pal = getSquaresPalette(config);
  const width = 1280;
  const height = 316;
  const animCss = buildSquaresAnimationStyle(config.animateReels);

  const commits = (config.recentCommits.length > 0
    ? config.recentCommits
    : [
        `${config.username || 'gitdeck'}: feat: building profile README studio cards`,
        'learning: refining SVG CSS keyframe choreography',
        'shipped: automated GitHub profile workflow sync',
        'init: started open-source portfolio architecture',
      ]
  ).slice(0, 4);

  const dateLabels = ['today', 'this week', 'last month', 'archive'];
  const rowStartY = 96;
  const rowStep = 50;
  const branchX = 62;
  const branchTopY = rowStartY + 4;
  const branchBotY = rowStartY + (commits.length - 1) * rowStep + 4;

  const rowsSvg = commits
    .map((raw, idx) => {
      const cy = rowStartY + idx * rowStep;
      const hash = hashSeed(raw).toString(16).padStart(7, '0').slice(0, 7);
      const isHead = idx === 0;
      const delay = (idx * 0.08).toFixed(2);
      const nodeColor = isHead ? pal.squares[4] : pal.squares[Math.max(1, 3 - idx)];
      const rowCls = config.animateReels ? ` class="sq-row" style="animation-delay:${delay}s"` : '';
      const cellCls = config.animateReels ? ` class="sq-cell" style="animation-delay:${delay}s"` : '';
      const headBadge = isHead
        ? `<rect x="166" y="${cy - 13}" width="118" height="22" rx="4" fill="${pal.squares[1]}" stroke="${pal.squares[3]}" stroke-width="1" />
           <text x="225" y="${cy + 2}" text-anchor="middle" font-family="${MONO_STACK}" font-size="11.5" font-weight="700" fill="${pal.accentSoft}">(HEAD -&gt; main)</text>`
        : '';
      const msgX = isHead ? 298 : 168;
      const maxMsg = isHead ? 72 : 84;
      const msg = truncate(raw, maxMsg);
      const dateTag = dateLabels[idx] || 'recent';

      return `<g${rowCls}>
        <rect${cellCls} x="${branchX - 7}" y="${cy - 7}" width="14" height="14" rx="3" fill="${nodeColor}" stroke="${pal.cardBg}" stroke-width="2" />
        <text x="92" y="${cy + 4}" font-family="${MONO_STACK}" font-size="14" font-weight="700" fill="${pal.accentSoft}">${hash}</text>
        ${headBadge}
        <text x="${msgX}" y="${cy + 4}" font-family="${MONO_STACK}" font-size="14.5" font-weight="${isHead ? '700' : '500'}" fill="${pal.textPrimary}">${escapeXml(
        msg
      )}</text>
        <text x="1232" y="${cy + 4}" text-anchor="end" font-family="${MONO_STACK}" font-size="12.5" font-weight="600" fill="${pal.textSecondary}">${dateTag}</text>
      </g>`;
    })
    .join('\n  ');

  const branchCls = config.animateReels ? ' class="sq-branch"' : '';

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-label="Git log graph about card">
  ${animCss}
  <rect x="1" y="1" width="${width - 2}" height="${height - 2}" rx="16" fill="${pal.cardBg}" stroke="${pal.border}" stroke-width="2" />
  <rect x="28" y="22" width="1224" height="40" rx="8" fill="${pal.cardInnerBg}" stroke="${pal.border}" stroke-width="1" />
  <rect x="44" y="36" width="12" height="12" rx="2.5" fill="${pal.squares[3]}" />
  <text x="68" y="47" font-family="${MONO_STACK}" font-size="13.5" font-weight="700" fill="${pal.textPrimary}">git log --graph --oneline -n ${commits.length}</text>
  <text x="1232" y="47" text-anchor="end" font-family="${MONO_STACK}" font-size="12.5" font-weight="600" fill="${pal.textSecondary}">ABOUT // COMMIT FEED</text>
  <line${branchCls} x1="${branchX}" y1="${branchTopY}" x2="${branchX}" y2="${branchBotY}" stroke="${pal.squares[2]}" stroke-width="3" stroke-linecap="round" />
  ${rowsSvg}
</svg>`;
}

/**
 * 3. Tech Stack Card (squares-stack.svg) — 1280x236 (1 row of 8) or 1280x374 (2 rows of 8)
 */
export function generateSquaresStackSvg(config: MixtapeConfig): string {
  const pal = getSquaresPalette(config);
  const width = 1280;

  // Build up to 16 tools cleanly from configured languages + project languages (never invented tools)
  const seen = new Set<string>();
  const tools: Array<{ name: string; percent?: number; color: string }> = [];
  for (const g of config.genres) {
    const clean = g.name.trim();
    if (!clean || seen.has(clean.toLowerCase())) continue;
    seen.add(clean.toLowerCase());
    tools.push({ name: clean, percent: g.percent, color: g.color });
  }
  for (const t of config.tracks) {
    const clean = (t.language || '').trim();
    if (!clean || seen.has(clean.toLowerCase())) continue;
    seen.add(clean.toLowerCase());
    tools.push({ name: clean, color: t.languageColor });
  }
  const activeTools = tools.slice(0, 16);
  const rowsCount = activeTools.length > 8 ? 2 : 1;
  const totalSlots = rowsCount * 8;
  const height = rowsCount === 2 ? 378 : 244;
  const animCss = buildSquaresAnimationStyle(config.animateReels);

  const cols = 8;
  const tileSize = 132;
  const gapX = 16;
  const gapY = 16;
  const startX = Math.round((width - (cols * tileSize + (cols - 1) * gapX)) / 2);
  const startY = 82;

  const tilesSvg: string[] = [];
  for (let i = 0; i < totalSlots; i++) {
    const row = Math.floor(i / cols);
    const col = i % cols;
    const tx = startX + col * (tileSize + gapX);
    const ty = startY + row * (tileSize + gapY);
    const tool = activeTools[i];
    const delay = (0.04 * (col + row * 2)).toFixed(2);
    const clsAttr = config.animateReels ? ` class="sq-cell" style="animation-delay:${delay}s"` : '';

    if (!tool) {
      tilesSvg.push(
        `<rect x="${tx}" y="${ty}" width="${tileSize}" height="${tileSize}" rx="12" fill="${pal.squares[0]}" stroke="${pal.border}" stroke-width="1.2" opacity="0.55" />`
      );
      continue;
    }

    const levelFill = i < 2 ? pal.squares[2] : i < 5 ? pal.squares[1] : pal.cardInnerBg;
    const iconSvg = renderStackToolIcon(
      tool.name,
      tx + (tileSize - 42) / 2,
      ty + 22,
      42,
      pal.textPrimary,
      pal.accentSoft
    );
    const label = truncate(tool.name, 13);
    const subLabel = typeof tool.percent === 'number' ? `${tool.percent}%` : 'STACK';

    tilesSvg.push(`<g${clsAttr}>
      <rect x="${tx}" y="${ty}" width="${tileSize}" height="${tileSize}" rx="12" fill="${levelFill}" stroke="${pal.borderStrong}" stroke-width="1.5" />
      <rect x="${tx + 10}" y="${ty + 10}" width="8" height="8" rx="2" fill="${pal.squares[Math.min(4, Math.max(2, 4 - Math.floor(i / 3)))]}" />
      ${iconSvg}
      <text x="${tx + tileSize / 2}" y="${ty + 96}" text-anchor="middle" font-family="${MONO_STACK}" font-size="13.5" font-weight="700" fill="${pal.textPrimary}">${escapeXml(
      label
    )}</text>
      <text x="${tx + tileSize / 2}" y="${ty + 115}" text-anchor="middle" font-family="${MONO_STACK}" font-size="11" font-weight="600" fill="${pal.textSecondary}">${subLabel}</text>
    </g>`);
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-label="Tech stack square tiles">
  ${animCss}
  <rect x="1" y="1" width="${width - 2}" height="${height - 2}" rx="16" fill="${pal.cardBg}" stroke="${pal.border}" stroke-width="2" />
  <rect x="34" y="28" width="14" height="14" rx="3" fill="${pal.squares[3]}" />
  <text x="58" y="40" font-family="${MONO_STACK}" font-size="15" font-weight="700" letter-spacing="1.2" fill="${pal.textPrimary}">TECH STACK</text>
  <text x="1244" y="40" text-anchor="end" font-family="${MONO_STACK}" font-size="13" font-weight="600" fill="${pal.textSecondary}">${activeTools.length} TOOLS · 8×${rowsCount} SQUARE GRID</text>
  ${tilesSvg.join('\n  ')}
</svg>`;
}

/**
 * 9. Footer Card (squares-footer.svg) — 1280x112
 */
export function generateSquaresFooterSvg(config: MixtapeConfig): string {
  const pal = getSquaresPalette(config);
  const width = 1280;
  const height = 112;
  const animCss = buildSquaresAnimationStyle(config.animateReels);

  const barSquaresCount = 32;
  const sqPitch = 18;
  const barStartX = 360;
  const barY = 48;
  const progressSquares = Array.from({ length: barSquaresCount }, (_, idx) => {
    const shadeIdx = idx < 6 ? 1 : idx < 14 ? 2 : idx < 24 ? 3 : 4;
    const delay = (idx * 0.025).toFixed(3);
    const clsAttr = config.animateReels ? ` class="sq-cell" style="animation-delay:${delay}s"` : '';
    return `<rect${clsAttr} x="${barStartX + idx * sqPitch}" y="${barY}" width="13" height="16" rx="3" fill="${pal.squares[shadeIdx]}" />`;
  }).join('');

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-label="git push origin main footer">
  ${animCss}
  <rect x="1" y="1" width="${width - 2}" height="${height - 2}" rx="16" fill="${pal.cardBg}" stroke="${pal.border}" stroke-width="2" />
  <rect x="34" y="49" width="12" height="14" rx="2.5" fill="${pal.squares[3]}" />
  <text x="58" y="61" font-family="${MONO_STACK}" font-size="16" font-weight="700" fill="${pal.textPrimary}">$ git push origin ${escapeXml(
    truncate(config.workflow?.branch || 'main', 18)
  )}</text>
  ${progressSquares}
  <text x="1244" y="61" text-anchor="end" font-family="${MONO_STACK}" font-size="15" font-weight="700" fill="${pal.accentSoft}">Everything up-to-date ✓</text>
</svg>`;
}
