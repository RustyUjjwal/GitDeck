import fs from 'node:fs';
import path from 'node:path';

export interface ServerOptions {
  port: number;
  host: string;
  useViteDev: boolean;
}

/**
 * Parses a standard .env file without external dependencies.
 * Supports comments, blank lines, optional `export` prefix, quotes, and CRLF.
 */
export function parseEnvFile(contents: string): Record<string, string> {
  const result: Record<string, string> = {};
  const lines = contents.split(/\r?\n/);

  for (const rawLine of lines) {
    const trimmed = rawLine.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;

    const line = trimmed.startsWith('export ') ? trimmed.slice(7).trim() : trimmed;
    const eqIdx = line.indexOf('=');
    if (eqIdx <= 0) continue;

    const key = line.slice(0, eqIdx).trim();
    if (!/^[A-Za-z_][A-Za-z0-9_]*$/.test(key)) continue;

    let value = line.slice(eqIdx + 1).trim();
    if (
      (value.startsWith('"') && value.endsWith('"') && value.length >= 2) ||
      (value.startsWith("'") && value.endsWith("'") && value.length >= 2)
    ) {
      const quote = value[0];
      value = value.slice(1, -1);
      if (quote === '"') {
        value = value.replace(/\\n/g, '\n').replace(/\\r/g, '\r').replace(/\\"/g, '"');
      }
    } else {
      const commentIdx = value.indexOf(' #');
      if (commentIdx >= 0) {
        value = value.slice(0, commentIdx).trim();
      }
    }

    result[key] = value;
  }

  return result;
}

/**
 * Loads `.env` and `.env.local` from `rootDir` into `targetEnv` (defaults to `process.env`).
 * Precedence: existing `targetEnv` > `.env.local` > `.env`.
 */
export function loadLocalEnv(
  rootDir: string = process.cwd(),
  targetEnv: Record<string, string | undefined> = process.env
): string[] {
  const initialKeys = new Set(
    Object.entries(targetEnv)
      .filter(([, val]) => val !== undefined)
      .map(([key]) => key)
  );
  const loadedFiles: string[] = [];

  for (const filename of ['.env', '.env.local']) {
    const filePath = path.join(rootDir, filename);
    if (!fs.existsSync(filePath)) continue;

    try {
      const parsed = parseEnvFile(fs.readFileSync(filePath, 'utf8'));
      for (const [key, value] of Object.entries(parsed)) {
        if (!initialKeys.has(key)) {
          targetEnv[key] = value;
        }
      }
      loadedFiles.push(filename);
    } catch {
      // Ignore unreadable env files so local startup still proceeds
    }
  }

  return loadedFiles;
}

/**
 * Resolves bind host, port, and Vite dev middleware mode from CLI flags and env.
 */
export function resolveServerOptions(
  argv: string[],
  env: Record<string, string | undefined>,
  hasDistBuild: boolean
): ServerOptions {
  const forceDev = argv.includes('--dev');
  const forceProd = argv.includes('--prod');

  const rawPort = Number(env.PORT);
  const port = Number.isInteger(rawPort) && rawPort >= 1 && rawPort <= 65535 ? rawPort : 3000;
  const host = env.HOST?.trim() || '0.0.0.0';

  let useViteDev: boolean;
  if (forceDev) {
    useViteDev = true;
  } else if (forceProd) {
    useViteDev = false;
  } else {
    useViteDev =
      env.NODE_ENV === 'development' || (env.NODE_ENV !== 'production' && !hasDistBuild);
  }

  return { port, host, useViteDev };
}
