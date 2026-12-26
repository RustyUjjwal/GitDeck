import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { describe, it } from 'node:test';
import { loadLocalEnv, parseEnvFile, resolveServerOptions } from '../../server/env.ts';

describe('local env loading & server options', () => {
  it('parses comments, CRLF, quotes, export prefixes, and values with equals signs', () => {
    const parsed = parseEnvFile(
      [
        '# comment line',
        '',
        'PORT=4123 # inline comment',
        'export HOST="127.0.0.1"',
        "GITHUB_TOKEN='tok=en=123'",
        'QUOTED="line1\\nline2"',
        'INVALID-KEY=skip',
        'EMPTY=',
      ].join('\r\n')
    );

    assert.deepEqual(parsed, {
      PORT: '4123',
      HOST: '127.0.0.1',
      GITHUB_TOKEN: 'tok=en=123',
      QUOTED: 'line1\nline2',
      EMPTY: '',
    });
  });

  it('loads .env and .env.local while preserving existing process env vars', () => {
    const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), 'gitdeck-env-test-'));
    try {
      fs.writeFileSync(
        path.join(tempDir, '.env'),
        'PORT=4000\nHOST=127.0.0.1\nGITHUB_TOKEN=from-env\n'
      );
      fs.writeFileSync(
        path.join(tempDir, '.env.local'),
        'PORT=5000\nGITHUB_TOKEN=from-local\n'
      );

      const target = { HOST: '0.0.0.0' };
      const loaded = loadLocalEnv(tempDir, target);

      assert.deepEqual(loaded, ['.env', '.env.local']);
      assert.equal(target.HOST, '0.0.0.0');
      assert.equal(target.PORT, '5000');
      assert.equal(target.GITHUB_TOKEN, 'from-local');
    } finally {
      fs.rmSync(tempDir, { recursive: true, force: true });
    }
  });

  it('resolves dev/prod flags, host, and valid port fallbacks', () => {
    assert.deepEqual(resolveServerOptions(['--dev'], {}, true), {
      port: 3000,
      host: '0.0.0.0',
      useViteDev: true,
    });
    assert.deepEqual(resolveServerOptions(['--prod'], { PORT: '8080', HOST: '127.0.0.1' }, false), {
      port: 8080,
      host: '127.0.0.1',
      useViteDev: false,
    });
    assert.deepEqual(resolveServerOptions([], { PORT: '99999' }, true), {
      port: 3000,
      host: '0.0.0.0',
      useViteDev: false,
    });
    assert.deepEqual(resolveServerOptions([], { PORT: 'abc' }, false), {
      port: 3000,
      host: '0.0.0.0',
      useViteDev: true,
    });
  });
});
