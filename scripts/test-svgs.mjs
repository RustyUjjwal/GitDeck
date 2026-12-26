import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import esbuild from 'esbuild';

const ROOT_DIR = process.cwd();

const rawAssetPlugin = {
  name: 'raw-asset-loader',
  setup(build) {
    build.onResolve({ filter: /\?raw$/ }, (args) => {
      const cleanPath = args.path.replace(/\?raw$/, '');
      const resolved = path.resolve(args.resolveDir, cleanPath);
      return { path: resolved, namespace: 'raw-asset' };
    });
    build.onLoad({ filter: /.*/, namespace: 'raw-asset' }, (args) => {
      const contents = fs.readFileSync(args.path, 'utf8');
      return {
        contents: `export default ${JSON.stringify(contents)};`,
        loader: 'js',
      };
    });
  },
};

const ENTRY_SOURCE = `
export { DEFAULT_MIXTAPE_CONFIG, formatSocialLinks } from './src/config/defaults.ts';
export { TEMPLATE_LIST, TEMPLATE_REGISTRY } from './src/config/templates.ts';
export { ADAPTIVE_THEME_PAIRS, getConfigForColorScheme } from './src/config/adaptiveTheme.ts';
export {
  THEME_PRESETS,
  HOLO_STYLE_PRESETS,
  METRO_STYLE_PRESETS,
  SOLAR_STYLE_PRESETS,
  GALAXY_STYLE_PRESETS,
  PIXEL_STYLE_PRESETS,
  SIGNAL_STYLE_PRESETS,
  CIRCUIT_STYLE_PRESETS,
  ANIME_STYLE_PRESETS,
  VALORANT_STYLE_PRESETS,
  VALORANT_RANK_LIST,
  GTAVI_STYLE_PRESETS,
  F1_STYLE_PRESETS,
  CLASSICOS_STYLE_PRESETS,
  VINYL_STYLE_PRESETS,
  GRIMOIRE_STYLE_PRESETS,
  BROADSHEET_STYLE_PRESETS,
  APOLLO_STYLE_PRESETS,
  CHRONO_STYLE_PRESETS,
  UKIYOE_STYLE_PRESETS,
  CAD_STYLE_PRESETS,
  BOTANICAL_STYLE_PRESETS,
  CINEMA_STYLE_PRESETS,
  AVIATION_STYLE_PRESETS,
  BENTO_STYLE_PRESETS,
  DOSSIER_STYLE_PRESETS,
  HORIZON_STYLE_PRESETS,
  MATRIX_STYLE_PRESETS,
  SKETCH_STYLE_PRESETS,
  SQUARES_STYLE_PRESETS,
  TERMINAL_STYLE_PRESETS,
  AURORA_STYLE_PRESETS,
  COMMITCITY_STYLE_PRESETS,
} from './src/config/presets.ts';
export {
  generateActiveTemplateSvgs,
  generateHeroPreviewSvg,
  generateThemeLinkButtons,
  getLinkButtonDimensions,
} from './src/templates/index.ts';
export { generateReadmeMarkdown } from './src/export/markdown.ts';
`;

function assertValidSvg(svg, label) {
  assert.equal(typeof svg, 'string', `${label}: SVG must be a string`);
  const trimmed = svg.trim();
  assert.ok(trimmed.startsWith('<svg'), `${label}: must start with <svg`);
  assert.ok(trimmed.endsWith('</svg>'), `${label}: must end with </svg>`);
  assert.ok(/viewBox="[^"]+"/.test(trimmed), `${label}: must define a viewBox`);
  assert.ok(!/\bNaN\b/.test(trimmed), `${label}: contains NaN`);
  assert.ok(!/>undefined</.test(trimmed), `${label}: contains >undefined<`);
  assert.ok(!/="undefined"/.test(trimmed), `${label}: contains ="undefined"`);
}

function assertEscapedHostileSvg(svg, label) {
  assertValidSvg(svg, label);
  const lower = svg.toLowerCase();
  assert.ok(!lower.includes('<script'), `${label}: unescaped <script tag detected in SVG output`);
  assert.ok(!lower.includes('</script>'), `${label}: unescaped </script> tag detected in SVG output`);
  assert.ok(!lower.includes('<img '), `${label}: unescaped <img> tag detected in SVG output`);
  assert.ok(!lower.includes('<b>bold</b>'), `${label}: unescaped <b> tag detected in SVG output`);
  assert.ok(!lower.includes('<tag>'), `${label}: unescaped <tag> detected in SVG output`);

  // Inspect every XML tag (<...>) outside <style> blocks for injected attributes or unsafe URIs
  const withoutStyle = svg.replace(/<style[\s\S]*?<\/style>/gi, '');
  const tags = withoutStyle.match(/<[^>]+>/g) || [];
  for (const tag of tags) {
    const tagLower = tag.toLowerCase();
    assert.ok(
      !/\son[a-z]+\s*=/i.test(tag),
      `${label}: injected event handler attribute detected in SVG tag: ${tag.slice(0, 120)}`
    );
    assert.ok(
      !tagLower.includes('javascript:'),
      `${label}: unsafe javascript: URI detected in SVG tag: ${tag.slice(0, 120)}`
    );
  }
}

async function runTests() {
  const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), 'gitdeck-svg-test-'));
  const bundleFile = path.join(tempDir, 'suite.mjs');

  try {
    await esbuild.build({
      stdin: {
        contents: ENTRY_SOURCE,
        resolveDir: ROOT_DIR,
        loader: 'ts',
      },
      bundle: true,
      format: 'esm',
      platform: 'node',
      target: 'node20',
      outfile: bundleFile,
      plugins: [rawAssetPlugin],
      logLevel: 'silent',
    });

    const mod = await import(pathToFileURL(bundleFile).href);
    const {
      DEFAULT_MIXTAPE_CONFIG,
      formatSocialLinks,
      TEMPLATE_LIST,
      TEMPLATE_REGISTRY,
      ADAPTIVE_THEME_PAIRS,
      generateActiveTemplateSvgs,
      generateHeroPreviewSvg,
      generateThemeLinkButtons,
      getLinkButtonDimensions,
      generateReadmeMarkdown,
      VALORANT_RANK_LIST,
    } = mod;

    const STYLE_VARIANTS = {
      mixtape: { key: 'themeId', ids: Object.keys(mod.THEME_PRESETS) },
      holo: { key: 'holoStyleId', ids: Object.keys(mod.HOLO_STYLE_PRESETS) },
      metro: { key: 'metroStyleId', ids: Object.keys(mod.METRO_STYLE_PRESETS) },
      solar: { key: 'solarStyleId', ids: Object.keys(mod.SOLAR_STYLE_PRESETS) },
      galaxy: { key: 'galaxyStyleId', ids: Object.keys(mod.GALAXY_STYLE_PRESETS) },
      pixel: { key: 'pixelStyleId', ids: Object.keys(mod.PIXEL_STYLE_PRESETS) },
      signal: { key: 'signalStyleId', ids: Object.keys(mod.SIGNAL_STYLE_PRESETS) },
      circuit: { key: 'circuitStyleId', ids: Object.keys(mod.CIRCUIT_STYLE_PRESETS) },
      anime: { key: 'animeStyleId', ids: Object.keys(mod.ANIME_STYLE_PRESETS) },
      valorant: { key: 'valorantStyleId', ids: Object.keys(mod.VALORANT_STYLE_PRESETS) },
      gtavi: { key: 'gtaViStyleId', ids: Object.keys(mod.GTAVI_STYLE_PRESETS) },
      f1: { key: 'f1StyleId', ids: Object.keys(mod.F1_STYLE_PRESETS) },
      classicos: { key: 'classicOsStyleId', ids: Object.keys(mod.CLASSICOS_STYLE_PRESETS) },
      vinyl: { key: 'vinylStyleId', ids: Object.keys(mod.VINYL_STYLE_PRESETS) },
      grimoire: { key: 'grimoireStyleId', ids: Object.keys(mod.GRIMOIRE_STYLE_PRESETS) },
      broadsheet: { key: 'broadsheetStyleId', ids: Object.keys(mod.BROADSHEET_STYLE_PRESETS) },
      apollo: { key: 'apolloStyleId', ids: Object.keys(mod.APOLLO_STYLE_PRESETS) },
      chrono: { key: 'chronoStyleId', ids: Object.keys(mod.CHRONO_STYLE_PRESETS) },
      ukiyoe: { key: 'ukiyoeStyleId', ids: Object.keys(mod.UKIYOE_STYLE_PRESETS) },
      cad: { key: 'cadStyleId', ids: Object.keys(mod.CAD_STYLE_PRESETS) },
      botanical: { key: 'botanicalStyleId', ids: Object.keys(mod.BOTANICAL_STYLE_PRESETS) },
      cinema: { key: 'cinemaStyleId', ids: Object.keys(mod.CINEMA_STYLE_PRESETS) },
      aviation: { key: 'aviationStyleId', ids: Object.keys(mod.AVIATION_STYLE_PRESETS) },
      bento: { key: 'bentoStyleId', ids: Object.keys(mod.BENTO_STYLE_PRESETS) },
      dossier: { key: 'dossierStyleId', ids: Object.keys(mod.DOSSIER_STYLE_PRESETS) },
      horizon: { key: 'horizonStyleId', ids: Object.keys(mod.HORIZON_STYLE_PRESETS) },
      matrix: { key: 'matrixStyleId', ids: Object.keys(mod.MATRIX_STYLE_PRESETS) },
      sketchbook: { key: 'sketchStyleId', ids: Object.keys(mod.SKETCH_STYLE_PRESETS) },
      squares: { key: 'squaresStyleId', ids: Object.keys(mod.SQUARES_STYLE_PRESETS) },
      terminal: { key: 'terminalStyleId', ids: Object.keys(mod.TERMINAL_STYLE_PRESETS) },
      aurora: { key: 'auroraStyleId', ids: Object.keys(mod.AURORA_STYLE_PRESETS) },
      commitcity: { key: 'commitCityStyleId', ids: Object.keys(mod.COMMITCITY_STYLE_PRESETS) },
    };

    assert.equal(TEMPLATE_LIST.length, 32, 'Expected 32 registered themes');

    let totalSvgsChecked = 0;
    let totalVariantsChecked = 0;

    for (const template of TEMPLATE_LIST) {
      const spec = STYLE_VARIANTS[template.id];
      assert.ok(spec, `Missing style variant map for ${template.id}`);
      assert.ok(ADAPTIVE_THEME_PAIRS[template.id], `Missing adaptive pair for ${template.id}`);

      const expectedKeys = Object.keys(TEMPLATE_REGISTRY[template.id].svgMeta).sort();

      for (const styleId of spec.ids) {
        const config = {
          ...DEFAULT_MIXTAPE_CONFIG,
          templateId: template.id,
          [spec.key]: styleId,
        };

        const svgs = generateActiveTemplateSvgs(config);
        const actualKeys = Object.keys(svgs).sort();
        assert.deepEqual(
          actualKeys,
          expectedKeys,
          `${template.id}/${styleId}: generated filenames must match svgMeta`
        );

        for (const [filename, svg] of Object.entries(svgs)) {
          assertValidSvg(svg, `${template.id}/${styleId}/${filename}`);
          totalSvgsChecked++;
        }

        const heroPreview = generateHeroPreviewSvg(config);
        assertValidSvg(heroPreview, `${template.id}/${styleId}/hero-preview`);

        const linkButtons = generateThemeLinkButtons(config);
        const linkEntries = Object.entries(linkButtons);
        assert.equal(linkEntries.length, 5, `${template.id}/${styleId}: expected 5 link buttons`);
        for (const [filename, svg] of linkEntries) {
          assertValidSvg(svg, `${template.id}/${styleId}/${filename}`);
          const kind = filename.replace(/^link-/, '').replace(/\.svg$/, '');
          const dims = getLinkButtonDimensions(template.id, kind);
          assert.ok(
            svg.includes(`width="${dims.width}"`) && svg.includes(`height="${dims.height}"`),
            `${template.id}/${styleId}/${filename}: SVG dimensions must match getLinkButtonDimensions (${dims.width}x${dims.height})`
          );
          totalSvgsChecked++;
        }

        totalVariantsChecked++;
      }

      // Static (non-animated) check
      const staticSvgs = generateActiveTemplateSvgs({
        ...DEFAULT_MIXTAPE_CONFIG,
        templateId: template.id,
        animateReels: false,
        animateSpine: false,
      });
      for (const [filename, svg] of Object.entries(staticSvgs)) {
        assertValidSvg(svg, `${template.id}/static/${filename}`);
        totalSvgsChecked++;
      }

      // Non-adaptive Markdown link button dimensions check
      const standardMd = generateReadmeMarkdown({
        ...DEFAULT_MIXTAPE_CONFIG,
        templateId: template.id,
        adaptiveColorScheme: false,
      });
      const ghDims = getLinkButtonDimensions(template.id, 'github');
      assert.ok(
        standardMd.includes(`link-github.svg" alt="GitHub" width="${ghDims.width}" height="${ghDims.height}"`),
        `${template.id}: link button img must declare explicit width and height`
      );

      // Adaptive Light/Dark Markdown check (GitHub Theme synced mode - default)
      const adaptiveGithubMd = generateReadmeMarkdown({
        ...DEFAULT_MIXTAPE_CONFIG,
        templateId: template.id,
        adaptiveColorScheme: true,
        adaptiveColorStrategy: 'github-toggle',
      });
      assert.ok(
        adaptiveGithubMd.includes('#gh-dark-mode-only') &&
          adaptiveGithubMd.includes('#gh-light-mode-only') &&
          !adaptiveGithubMd.includes('<picture>'),
        `${template.id}: github-toggle adaptive markdown must use GitHub mode fragments for both cards and link buttons`
      );

      // Adaptive Light/Dark Markdown check (OS <picture> mode)
      const adaptivePictureMd = generateReadmeMarkdown({
        ...DEFAULT_MIXTAPE_CONFIG,
        templateId: template.id,
        adaptiveColorScheme: true,
        adaptiveColorStrategy: 'os-picture',
      });
      assert.ok(
        adaptivePictureMd.includes('<picture>') &&
          adaptivePictureMd.includes('prefers-color-scheme: dark') &&
          adaptivePictureMd.includes('prefers-color-scheme: light'),
        `${template.id}: os-picture adaptive markdown must emit <picture> media queries for cards`
      );
      assert.ok(
        !adaptivePictureMd.includes('><picture>') &&
          adaptivePictureMd.includes('link-github.svg#gh-dark-mode-only') &&
          adaptivePictureMd.includes('link-github.svg#gh-light-mode-only'),
        `${template.id}: adaptive link buttons must use GitHub mode fragments instead of nesting <picture> inside <a>`
      );
    }

    // Valorant rank-edition check across all 9 tiers
    for (const rank of VALORANT_RANK_LIST) {
      const rankSvgs = generateActiveTemplateSvgs({
        ...DEFAULT_MIXTAPE_CONFIG,
        templateId: 'valorant',
        valorantStyleId: 'rank-edition',
        valorantRankId: rank.id,
      });
      for (const [filename, svg] of Object.entries(rankSvgs)) {
        assertValidSvg(svg, `valorant/rank-edition/${rank.id}/${filename}`);
        totalSvgsChecked++;
      }
    }

    // Custom font injection check (headings scope across all 32 themes + full scope check)
    for (const template of TEMPLATE_LIST) {
      const heroFontSvg = generateHeroPreviewSvg({
        ...DEFAULT_MIXTAPE_CONFIG,
        templateId: template.id,
        customFonts: {
          global: {
            dataUri: 'data:font/woff2;base64,d09GMgABAAAAAA==',
            name: 'TestFont.woff2',
            scope: 'display',
          },
        },
      });
      assert.ok(
        heroFontSvg.includes('@font-face') &&
          heroFontSvg.includes('data:font/woff2;base64,d09GMgABAAAAAA=='),
        `${template.id}: display-scope custom font must inject @font-face into hero SVG`
      );
      totalSvgsChecked++;
    }

    // Custom font skipLinkButtons check
    const skippedFontBtns = generateThemeLinkButtons({
      ...DEFAULT_MIXTAPE_CONFIG,
      templateId: 'valorant',
      customFonts: {
        global: {
          dataUri: 'data:font/woff2;base64,d09GMgABAAAAAA==',
          name: 'LargeFont.woff2',
          scope: 'display',
          skipLinkButtons: true,
        },
      },
    });
    assert.ok(
      !skippedFontBtns['link-github.svg'].includes('@font-face'),
      'skipLinkButtons must omit @font-face from link button SVGs'
    );

    // Strict social URL sanitization check
    const sanitizedLinks = formatSocialLinks({
      ...DEFAULT_MIXTAPE_CONFIG,
      website: 'javascript:alert(1)',
      linkedin: 'data:text/html,evil',
      twitter: ' @validhandle ',
      email: 'user@example.com',
    });
    assert.ok(
      !sanitizedLinks.some((l) => l.kind === 'website' || l.kind === 'linkedin'),
      'Unsafe javascript:/data: social URLs must be rejected'
    );
    assert.equal(
      sanitizedLinks.find((l) => l.kind === 'twitter')?.href,
      'https://x.com/validhandle'
    );
    assert.equal(
      sanitizedLinks.find((l) => l.kind === 'email')?.href,
      'mailto:user@example.com'
    );

    // Custom accent override check across all 32 themes & 77 style variants (cards + link buttons)
    const testAccentHex = '#10b981';
    for (const template of TEMPLATE_LIST) {
      const spec = STYLE_VARIANTS[template.id];
      for (const styleId of spec.ids) {
        const baseConfig = {
          ...DEFAULT_MIXTAPE_CONFIG,
          templateId: template.id,
          [spec.key]: styleId,
          accentOverrides: {},
        };
        const accentConfig = {
          ...baseConfig,
          accentOverrides: { [template.id]: testAccentHex },
        };

        const baseSvgs = generateActiveTemplateSvgs(baseConfig);
        const accentSvgs = generateActiveTemplateSvgs(accentConfig);
        const changedCards = Object.keys(baseSvgs).filter(
          (file) => baseSvgs[file] !== accentSvgs[file]
        );
        assert.ok(
          changedCards.length > 0,
          `${template.id}/${styleId}: accent override must tint at least one SVG card`
        );

        const baseBtns = generateThemeLinkButtons(baseConfig);
        const accentBtns = generateThemeLinkButtons(accentConfig);
        const changedBtns = Object.keys(baseBtns).filter(
          (file) => baseBtns[file] !== accentBtns[file]
        );
        assert.ok(
          changedBtns.length > 0,
          `${template.id}/${styleId}: accent override must tint at least one link button`
        );
      }
    }

    // Hostile-input XML/XSS escaping check across all 32 themes (cards, hero preview, link buttons)
    const hostileConfigBase = {
      ...DEFAULT_MIXTAPE_CONFIG,
      username: 'bad"><script>alert(1)</script>',
      displayName: '<script>alert("name")</script> & "Dev"',
      bio: 'Building <img src=x onerror=alert(1)> & "fast" tools < 1ms',
      location: 'Earth" onload="alert(1)',
      role: 'Lead <script>x</script> Engineer',
      website: 'javascript:alert(1)',
      email: '"><script>alert(2)</script>@example.com',
      twitter: 'bad"onload="x',
      linkedin: 'https://linkedin.com/in/test"><script>alert(3)</script>',
      customFooter: 'Footer <script>alert(4)</script> & "quotes"',
      sideALabel: 'SIDE A <script>x</script>',
      sideBLabel: 'SIDE B "onload="alert(1)',
      avatarDataUri: 'javascript:alert(1)" onload="alert(2)',
      tracks: [
        {
          id: 't1',
          name: '<script>alert("repo")</script>',
          description: 'Desc " onload="alert(1) & <img src=x onerror=alert(2)>',
          language: 'Type<Script>',
          languageColor: '#ff0000" onload="alert(1)',
          stars: 99,
          url: 'javascript:alert(1)',
          duration: '3:14',
        },
        {
          id: 't2',
          name: 'repo & "quotes" <tag>',
          description: "Single 'quote' & <b>bold</b>",
          language: 'Rust',
          languageColor: '#dea584',
          stars: 42,
          url: 'https://github.com/octocat/repo',
          duration: '4:20',
        },
      ],
      genres: [
        { name: 'Type<script>Script', percent: 60, color: '#3178c6" onload="x' },
        { name: 'Go & "Rust"', percent: 40, color: '#00add8' },
      ],
      recentCommits: [
        'feat: fix <script>alert(1)</script> & "escaping"',
        'chore: sanitize <img src=x onerror=alert(1)>',
      ],
    };

    let totalHostileSvgsChecked = 0;
    for (const template of TEMPLATE_LIST) {
      const hostileConfig = {
        ...hostileConfigBase,
        templateId: template.id,
      };
      const hostileSvgs = generateActiveTemplateSvgs(hostileConfig);
      for (const [filename, svg] of Object.entries(hostileSvgs)) {
        assertEscapedHostileSvg(svg, `hostile/${template.id}/${filename}`);
        totalHostileSvgsChecked++;
      }
      const hostileHero = generateHeroPreviewSvg(hostileConfig);
      assertEscapedHostileSvg(hostileHero, `hostile/${template.id}/hero-preview`);
      totalHostileSvgsChecked++;

      const hostileButtons = generateThemeLinkButtons(hostileConfig);
      for (const [filename, svg] of Object.entries(hostileButtons)) {
        assertEscapedHostileSvg(svg, `hostile/${template.id}/${filename}`);
        totalHostileSvgsChecked++;
      }
    }

    // Full-bio completeness check across all 31 SVG themes (no truncation, dynamic height expansion)
    const longBio =
      'sentinelStart building resilient developer tooling across distributed edge clusters, crafting clean modular architectures, mentoring engineering teams worldwide, and shipping open source packages every single week sentinelEnd';
    const bioTokens = longBio.toLowerCase().split(/\s+/);
    let totalBioCardsChecked = 0;
    for (const template of TEMPLATE_LIST) {
      if (template.id === 'galaxy') continue; // Galaxy renders bio in HTML with zero truncation
      const shortSvgs = generateActiveTemplateSvgs({
        ...DEFAULT_MIXTAPE_CONFIG,
        templateId: template.id,
        bio: 'Short bio.',
      });
      const longSvgs = generateActiveTemplateSvgs({
        ...DEFAULT_MIXTAPE_CONFIG,
        templateId: template.id,
        bio: longBio,
      });

      const bioCards = Object.entries(longSvgs).filter(([, svg]) =>
        svg.toLowerCase().includes('sentinelstart')
      );
      assert.ok(
        bioCards.length > 0,
        `${template.id}: expected at least one SVG card rendering the bio`
      );

      for (const [filename, svg] of bioCards) {
        assertValidSvg(svg, `long-bio/${template.id}/${filename}`);
        const textOnly = svg
          .replace(/<style[\s\S]*?<\/style>/gi, ' ')
          .replace(/<[^>]+>/g, ' ')
          .replace(/\s+/g, ' ')
          .toLowerCase();
        for (const token of bioTokens) {
          assert.ok(
            textOnly.includes(token),
            `${template.id}/${filename}: bio token "${token}" missing or truncated`
          );
        }
        assert.ok(
          !textOnly.includes('sentinelend…') && !textOnly.includes('sentinelend...'),
          `${template.id}/${filename}: bio should not end with ellipsis`
        );

        const shortHeight = Number(shortSvgs[filename].match(/height="(\d+)"/)?.[1] || 0);
        const longHeight = Number(svg.match(/height="(\d+)"/)?.[1] || 0);
        assert.ok(
          longHeight > shortHeight,
          `${template.id}/${filename}: card height (${longHeight}) must expand beyond short bio height (${shortHeight})`
        );
        totalBioCardsChecked++;
      }
    }

    // Side-by-side half-width card pairing check (dossier & squares)
    const dossierMd = generateReadmeMarkdown({
      ...DEFAULT_MIXTAPE_CONFIG,
      templateId: 'dossier',
      adaptiveColorScheme: false,
    });
    assert.ok(
      dossierMd.includes('dossier-focus.svg" alt="01 // Core Focus" width="49%" align="top"') &&
        dossierMd.includes('dossier-roles.svg" alt="02 // More Than a Job Title" width="49%" align="top"'),
      'dossier: focus and roles cards must export side by side at 49% width'
    );
    const squaresMd = generateReadmeMarkdown({
      ...DEFAULT_MIXTAPE_CONFIG,
      templateId: 'squares',
      adaptiveColorScheme: false,
    });
    assert.ok(
      squaresMd.includes('squares-stats.svg" alt="GitHub Stats Squares" width="49%" align="top"') &&
        squaresMd.includes('squares-languages.svg" alt="Top Languages Breakdown" width="49%" align="top"') &&
        squaresMd.includes('squares-project-1.svg" alt="Featured Project Card 01" width="49%" align="top"') &&
        squaresMd.includes('squares-project-4.svg" alt="Featured Project Card 04" width="49%" align="top"'),
      'squares: stats/languages and project cards 1-4 must export side by side at 49% width'
    );
    const auroraMd = generateReadmeMarkdown({
      ...DEFAULT_MIXTAPE_CONFIG,
      templateId: 'aurora',
      adaptiveColorScheme: false,
    });
    assert.ok(
      auroraMd.includes('aurora-build.svg" alt="What I Build" width="49%" align="top"') &&
        auroraMd.includes('aurora-life.svg" alt="Life &amp; Story Carousel" width="49%" align="top"'),
      'aurora: build and life cards must export side by side at 49% width'
    );
    const cityMd = generateReadmeMarkdown({
      ...DEFAULT_MIXTAPE_CONFIG,
      templateId: 'commitcity',
      adaptiveColorScheme: false,
    });
    assert.ok(
      cityMd.includes('city-districts.svg" alt="Language Districts" width="49%" align="top"') &&
        cityMd.includes('city-metrics.svg" alt="Elevation Metrics" width="49%" align="top"'),
      'commitcity: districts and metrics cards must export side by side at 49% width'
    );

    // Native Node ESM server smoke check
    const serverSyncMod = await import(
      pathToFileURL(path.join(ROOT_DIR, 'server/github/syncRoute.ts')).href
    );
    assert.equal(
      typeof serverSyncMod.githubSyncRouter,
      'function',
      'server/github/syncRoute.ts must load cleanly under native Node ESM'
    );

    console.log(
      `PASS: Verified ${TEMPLATE_LIST.length} themes, ${totalVariantsChecked} style variants, ${VALORANT_RANK_LIST.length} Valorant ranks, custom font (all ${TEMPLATE_LIST.length} themes), accent override (all ${totalVariantsChecked} variants), hostile-input escaping (${totalHostileSvgsChecked} SVGs), full-bio rendering (${totalBioCardsChecked} SVG cards), adaptive export (${totalSvgsChecked} SVGs validated), and Express ESM.`
    );
  } finally {
    fs.rmSync(tempDir, { recursive: true, force: true });
  }
}

runTests().catch((err) => {
  console.error('FAIL:', err);
  process.exit(1);
});
