import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import * as esbuild from 'esbuild';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';

const WORKFLOW_VIRTUAL_ID = 'virtual:workflow-updater-script';
const RESOLVED_WORKFLOW_VIRTUAL_ID = `\0${WORKFLOW_VIRTUAL_ID}`;

export default defineConfig(() => {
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
            entryPoints: [path.resolve(__dirname, 'scripts/github-action-entry.ts')],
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
                  build.onResolve({filter: /\?raw$/}, (args) => {
                    const cleanPath = args.path.replace(/\?raw$/, '');
                    return {
                      path: path.resolve(args.resolveDir, cleanPath),
                      namespace: 'raw-file',
                    };
                  });
                  build.onLoad({filter: /.*/, namespace: 'raw-file'}, (args) => ({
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
      // Copies src/assets into dist/ so root-relative URLs like
      // "/src/assets/images/..." (e.g. generate_image output) still resolve
      // in production builds. Do not remove.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const srcAssets = path.resolve(__dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }
        },
      },
    ],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
