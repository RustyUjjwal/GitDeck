import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import * as esbuild from 'esbuild';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { defineConfig } from 'vite';

const rootDir = path.dirname(fileURLToPath(import.meta.url));

const WORKFLOW_VIRTUAL_ID = 'virtual:workflow-updater-script';
const RESOLVED_WORKFLOW_VIRTUAL_ID = `\0${WORKFLOW_VIRTUAL_ID}`;

export default defineConfig(() => {
  const disableHmr = process.env.DISABLE_HMR === 'true';

  return {
    plugins: [
      react(),
      tailwindcss(),
      {
        name: 'bundle-workflow-updater',
        resolveId(id: string) {
          if (id === WORKFLOW_VIRTUAL_ID) {
            return RESOLVED_WORKFLOW_VIRTUAL_ID;
          }
          return null;
        },
        async load(id: string) {
          if (id !== RESOLVED_WORKFLOW_VIRTUAL_ID) {
            return null;
          }
          const result = await esbuild.build({
            entryPoints: [path.resolve(rootDir, 'scripts/github-action-entry.ts')],
            bundle: true,
            platform: 'node',
            format: 'esm',
            target: 'node20',
            minify: true,
            write: false,
            plugins: [
              {
                name: 'vite-raw-loader',
                setup(build) {
                  build.onResolve({ filter: /\?raw$/ }, (args) => {
                    const cleanPath = args.path.replace(/\?raw$/, '');
                    return {
                      path: path.resolve(args.resolveDir, cleanPath),
                      namespace: 'raw-file',
                    };
                  });
                  build.onLoad({ filter: /.*/, namespace: 'raw-file' }, (args) => ({
                    contents: fs.readFileSync(args.path, 'utf8'),
                    loader: 'text',
                  }));
                },
              },
            ],
            banner: {
              js: '// Auto-generated standalone GitHub Actions README updater (Node 20+, zero dependencies).\n',
            },
          });
          const bundled = result.outputFiles?.[0]?.text ?? '';
          return `export default ${JSON.stringify(bundled)};`;
        },
      },
    ],
    server: {
      allowedHosts: true as const,
      hmr: !disableHmr,
      watch: disableHmr ? null : {},
      proxy: {
        '/api': `http://localhost:${Number(process.env.PORT) || 3000}`,
      },
    },
  };
});
