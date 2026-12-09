import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { after, before, describe, it } from 'node:test';
import { pathToFileURL } from 'node:url';
import esbuild from 'esbuild';

let tempDir;
let sanitizeConfig;
let DEFAULT_MIXTAPE_CONFIG;

before(async () => {
  tempDir = fs.mkdtempSync(path.join(os.tmpdir(), 'gitdeck-sanitize-test-'));
  const outfile = path.join(tempDir, 'sanitize.mjs');
  await esbuild.build({
    stdin: {
      contents: `
        export { sanitizeConfig } from './src/config/sanitize.ts';
        export { DEFAULT_MIXTAPE_CONFIG } from './src/config/defaultConfig.ts';
      `,
      resolveDir: process.cwd(),
      loader: 'ts',
    },
    bundle: true,
    format: 'esm',
    platform: 'node',
    target: 'node20',
    outfile,
    logLevel: 'silent',
  });
  const mod = await import(pathToFileURL(outfile).href);
  sanitizeConfig = mod.sanitizeConfig;
  DEFAULT_MIXTAPE_CONFIG = mod.DEFAULT_MIXTAPE_CONFIG;
});

after(() => {
  if (tempDir) {
    fs.rmSync(tempDir, { recursive: true, force: true });
  }
});

describe('sanitizeConfig', () => {
  it('falls back to safe defaults for invalid templateId and style IDs', () => {
    const out = sanitizeConfig({
      templateId: 'not-a-theme',
      themeId: 'invalid-deck',
      galaxyStyleId: 'unknown',
      adaptiveColorStrategy: 'bad-strategy',
    });

    assert.equal(out.templateId, 'mixtape');
    assert.equal(out.themeId, DEFAULT_MIXTAPE_CONFIG.themeId);
    assert.equal(out.galaxyStyleId, DEFAULT_MIXTAPE_CONFIG.galaxyStyleId);
    assert.equal(out.adaptiveColorStrategy, 'github-toggle');
  });

  it('preserves all newly added light style IDs across themes', () => {
    const out = sanitizeConfig({
      templateId: 'cinema',
      themeId: 'daylight-deck',
      galaxyStyleId: 'celestial-ivory',
      pixelStyleId: 'sunlit-studio',
      signalStyleId: 'daylight-telemetry',
      circuitStyleId: 'ceramic-pcb',
      gtaViStyleId: 'ocean-drive-day',
      f1StyleId: 'paddock-white',
      vinylStyleId: 'studio-ivory',
      apolloStyleId: 'mission-manual',
      cinemaStyleId: 'daylight-contact',
    });

    assert.equal(out.templateId, 'cinema');
    assert.equal(out.themeId, 'daylight-deck');
    assert.equal(out.galaxyStyleId, 'celestial-ivory');
    assert.equal(out.pixelStyleId, 'sunlit-studio');
    assert.equal(out.signalStyleId, 'daylight-telemetry');
    assert.equal(out.circuitStyleId, 'ceramic-pcb');
    assert.equal(out.gtaViStyleId, 'ocean-drive-day');
    assert.equal(out.f1StyleId, 'paddock-white');
    assert.equal(out.vinylStyleId, 'studio-ivory');
    assert.equal(out.apolloStyleId, 'mission-manual');
    assert.equal(out.cinemaStyleId, 'daylight-contact');
  });

  it('rejects unsafe custom font data URIs and invalid accent hex colors', () => {
    const out = sanitizeConfig({
      customFonts: {
        global: {
          dataUri: 'data:text/html;base64,PHNjcmlwdD4=',
          name: '<script>evil</script>',
          scope: 'full',
        },
        mixtape: {
          dataUri: 'data:font/woff2;base64,d09GMgABAAAAAA==',
          name: 'Clean "Font"\nName',
          scope: 'all',
          skipLinkButtons: true,
        },
        unknownTheme: {
          dataUri: 'data:font/woff2;base64,d09GMgABAAAAAA==',
          name: 'Ignored',
          scope: 'display',
        },
      },
      accentOverrides: {
        global: '#10B981',
        mixtape: 'red; background:url(javascript:alert(1))',
        unknownTheme: '#ff0000',
      },
    });

    assert.equal(out.customFonts?.global, undefined);
    assert.equal(out.customFonts?.mixtape?.name, 'Clean FontName');
    assert.equal(out.customFonts?.mixtape?.scope, 'all');
    assert.equal(out.customFonts?.mixtape?.skipLinkButtons, true);
    assert.equal(out.customFonts?.unknownTheme, undefined);

    assert.deepEqual(out.accentOverrides, { global: '#10b981' });
  });

  it('migrates legacy Valorant custom font fields seamlessly', () => {
    const out = sanitizeConfig({
      valorantFontDataUri: 'data:font/ttf;base64,AAEAAA==',
      valorantFontName: 'Valorant.ttf',
      valorantFontScope: 'all',
    });

    assert.equal(out.customFonts?.valorant?.dataUri, 'data:font/ttf;base64,AAEAAA==');
    assert.equal(out.customFonts?.valorant?.name, 'Valorant.ttf');
    assert.equal(out.customFonts?.valorant?.scope, 'all');
  });

  it('sanitizes workflow branch, commit message, rotationPool, hiddenCards, and cardOrder', () => {
    const out = sanitizeConfig({
      hiddenCards: { 'spine.svg': true, 'hero.svg': false, 'other.svg': 'yes' },
      cardOrder: {
        mixtape: ['cassette-hero.svg', 123, 'spine.svg'],
        notATheme: ['x.svg'],
      },
      workflow: {
        ...DEFAULT_MIXTAPE_CONFIG.workflow,
        branch: 'main; rm -rf /',
        commitMessage: 'chore: update\nwith newline',
        rotationPool: ['mixtape', 'valorant', 'mixtape', 'invalid-theme'],
      },
    });

    assert.deepEqual(out.hiddenCards, { 'spine.svg': true });
    assert.deepEqual(out.cardOrder, { mixtape: ['cassette-hero.svg', 'spine.svg'] });
    assert.equal(out.workflow.branch, 'mainrm-rf/');
    assert.equal(out.workflow.commitMessage, 'chore: update with newline');
    assert.deepEqual(out.workflow.rotationPool, ['mixtape', 'valorant']);
    assert.equal(out.workflow.syncProfile, true);

    const legacyOut = sanitizeConfig({
      workflow: {
        schedule: 'daily',
        syncStats: true,
      },
    });
    assert.equal(legacyOut.workflow.syncProfile, true);

    const disabledOut = sanitizeConfig({
      workflow: {
        syncProfile: false,
      },
    });
    assert.equal(disabledOut.workflow.syncProfile, false);
  });
});
