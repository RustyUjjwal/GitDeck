import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { after, before, describe, it } from 'node:test';
import { pathToFileURL } from 'node:url';
import esbuild from 'esbuild';

let tempDir;
let mod;

before(async () => {
  tempDir = fs.mkdtempSync(path.join(os.tmpdir(), 'gitdeck-backup-test-'));
  const outfile = path.join(tempDir, 'backup.mjs');
  await esbuild.build({
    stdin: {
      contents: `
        export * from './src/config/backup.ts';
        export { createSnapshot, MAX_SNAPSHOTS } from './src/config/snapshots.ts';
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
  mod = await import(pathToFileURL(outfile).href);
});

after(() => {
  if (tempDir) {
    fs.rmSync(tempDir, { recursive: true, force: true });
  }
});

describe('JSON backup export and import', () => {
  it('round-trips a full GitDeck backup including config, snapshots, and favorites', () => {
    const config = {
      ...mod.DEFAULT_MIXTAPE_CONFIG,
      username: 'octocat',
      displayName: 'Octo Cat',
      templateId: 'valorant',
    };
    const snap = mod.createSnapshot('Main Setup', config);
    const json = mod.serializeBackupJson(config, [snap], ['valorant', 'mixtape', 'valorant']);

    const parsed = mod.parseBackupJson(json);
    assert.equal(parsed.kind, 'backup');
    assert.equal(parsed.config.username, 'octocat');
    assert.equal(parsed.config.templateId, 'valorant');
    assert.equal(parsed.snapshots?.length, 1);
    assert.equal(parsed.snapshots?.[0].name, 'Main Setup');
    assert.deepEqual(parsed.favoriteIds, ['valorant', 'mixtape']);
    assert.ok(typeof parsed.exportedAt === 'string' && parsed.exportedAt.length > 0);
  });

  it('builds safe backup filenames with ISO date stamps', () => {
    const date = new Date('2026-12-20T08:00:00Z');
    assert.equal(
      mod.buildBackupFilename('Rusty Ujjwal/Dev!', date),
      'gitdeck-backup-rusty-ujjwal-dev-2026-12-20.json'
    );
    assert.equal(mod.buildBackupFilename('   ', date), 'gitdeck-backup-profile-2026-12-20.json');
  });

  it('imports plain studio-config.json files gracefully', () => {
    const raw = JSON.stringify({
      templateId: 'circuit',
      username: 'dev',
      displayName: 'Dev User',
    });
    const parsed = mod.parseBackupJson(raw);
    assert.equal(parsed.kind, 'config');
    assert.equal(parsed.config.templateId, 'circuit');
    assert.equal(parsed.config.username, 'dev');
    assert.equal(parsed.snapshots, undefined);
    assert.equal(parsed.favoriteIds, undefined);
  });

  it('sanitizes invalid snapshots, duplicate IDs, and unknown favorites on import', () => {
    const raw = JSON.stringify({
      app: 'gitdeck',
      version: 1,
      config: { templateId: 'not-real', username: 'safe' },
      snapshots: [
        { id: 'dup', name: 'First', savedAt: 'invalid-date', config: { templateId: 'mixtape' } },
        { id: 'dup', name: 'Duplicate Ignored', config: { templateId: 'circuit' } },
        { id: '', name: 'Bad Id', config: { templateId: 'mixtape' } },
        { id: 'ok-2', name: '   ', config: { templateId: 'f1' } },
      ],
      favoriteIds: ['f1', 'not-a-theme', 123, 'f1', 'apollo'],
    });
    const parsed = mod.parseBackupJson(raw);
    assert.equal(parsed.kind, 'backup');
    assert.equal(parsed.config.templateId, 'mixtape');
    assert.equal(parsed.snapshots?.length, 2);
    assert.equal(parsed.snapshots?.[0].name, 'First');
    assert.equal(parsed.snapshots?.[1].name, 'Untitled snapshot');
    assert.deepEqual(parsed.favoriteIds, ['f1', 'apollo']);
  });

  it('rejects empty, malformed, array, and unrecognized JSON files', () => {
    assert.throws(() => mod.parseBackupJson(''), /empty/i);
    assert.throws(() => mod.parseBackupJson('{bad'), /syntax/i);
    assert.throws(() => mod.parseBackupJson('[]'), /object/i);
    assert.throws(() => mod.parseBackupJson('{"foo":"bar"}'), /Unrecognized/i);
  });

  it('merges snapshots and favorites while deduplicating and respecting MAX_SNAPSHOTS', () => {
    const existing = Array.from({ length: mod.MAX_SNAPSHOTS }, (_, idx) => ({
      id: `existing-${idx}`,
      name: `Old ${idx}`,
      templateId: 'mixtape',
      savedAt: '2026-01-01T00:00:00.000Z',
      config: mod.DEFAULT_MIXTAPE_CONFIG,
    }));
    const incoming = [
      {
        id: 'existing-0',
        name: 'Updated 0',
        templateId: 'f1',
        savedAt: '2026-02-01T00:00:00.000Z',
        config: { ...mod.DEFAULT_MIXTAPE_CONFIG, templateId: 'f1' },
      },
      {
        id: 'new-1',
        name: 'New 1',
        templateId: 'apollo',
        savedAt: '2026-02-02T00:00:00.000Z',
        config: { ...mod.DEFAULT_MIXTAPE_CONFIG, templateId: 'apollo' },
      },
    ];

    const mergedSnaps = mod.mergeSnapshots(existing, incoming);
    assert.equal(mergedSnaps.length, mod.MAX_SNAPSHOTS);
    assert.equal(mergedSnaps[0].id, 'existing-0');
    assert.equal(mergedSnaps[0].name, 'Updated 0');
    assert.equal(mergedSnaps[1].id, 'new-1');

    const mergedFavs = mod.mergeFavoriteIds(['mixtape', 'circuit'], ['valorant', 'mixtape']);
    assert.deepEqual(mergedFavs, ['valorant', 'mixtape', 'circuit']);
  });
});
