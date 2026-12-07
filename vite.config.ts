import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';

export default defineConfig(() => {
  return {
    base: './',
    plugins: [
      react(),
      tailwindcss(),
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
          // Ensure GitHub Pages serves built assets without Jekyll filtering
          // and restores clean URLs (without #) when refreshing subroutes.
          const spa404Html = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>Stage Seven</title>
    <script>
      (function () {
        var subRoutes = ['/about', '/projects', '/contact', '/studio', '/privacy', '/cookies', '/legal', '/terms'];
        var pathname = window.location.pathname.replace(/\\/+$/, '') || '/';
        var base = '/';
        for (var i = 0; i < subRoutes.length; i++) {
          if (pathname === subRoutes[i]) {
            base = '/';
            break;
          }
          if (pathname.slice(-subRoutes[i].length) === subRoutes[i]) {
            base = pathname.slice(0, pathname.length - subRoutes[i].length) + '/';
            break;
          }
        }
        try {
          window.sessionStorage.setItem('stage_seven_spa_redirect', pathname);
        } catch (e) {}
        window.location.replace(window.location.origin + base);
      })();
    </script>
  </head>
  <body></body>
</html>
`;

          if (fs.existsSync(distDir)) {
            fs.writeFileSync(path.join(distDir, '.nojekyll'), '');
            fs.writeFileSync(path.join(distDir, '404.html'), spa404Html);
            const indexHtml = path.join(distDir, 'index.html');

            // Mirror the compiled static site into /docs so deploying from
            // GitHub Pages (Branch: main, Folder: /docs) or uploading docs/
            // works immediately without needing a CI build step.
            const docsDir = path.resolve(__dirname, 'docs');
            fs.rmSync(docsDir, {recursive: true, force: true});
            fs.mkdirSync(docsDir, {recursive: true});
            if (fs.existsSync(indexHtml)) {
              fs.copyFileSync(indexHtml, path.join(docsDir, 'index.html'));
            }
            fs.writeFileSync(path.join(docsDir, '404.html'), spa404Html);
            fs.writeFileSync(path.join(docsDir, '.nojekyll'), '');
            const distBundleAssets = path.join(distDir, 'assets');
            if (fs.existsSync(distBundleAssets)) {
              fs.cpSync(distBundleAssets, path.join(docsDir, 'assets'), {
                recursive: true,
                force: true,
              });
            }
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
