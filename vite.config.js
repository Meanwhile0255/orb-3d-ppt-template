import { defineConfig } from 'vite';

/**
 * Converts Vite's production HTML script tag from `type="module" crossorigin`
 * into a classic `defer` script so `dist/index.html` works 100% directly via
 * double-clicking `file://` on ANY Windows/Mac computer with ZERO server needed!
 */
function fileProtocolFriendlyPlugin() {
  return {
    name: 'file-protocol-friendly',
    apply: 'build',
    transformIndexHtml(html) {
      return html
        .replace(/<script\s+type="module"\s+crossorigin\s+src="([^"]+)"><\/script>/g, '<script defer src="$1"></script>')
        .replace(/<script\s+type="module"\s+src="([^"]+)"><\/script>/g, '<script defer src="$1"></script>')
        .replace(/\s+crossorigin/g, '');
    },
  };
}

export default defineConfig({
  base: './',
  plugins: [fileProtocolFriendlyPlugin()],
  server: {
    host: '127.0.0.1',
    port: 5173,
    open: false,
  },
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    modulePreload: false,
    rollupOptions: {
      output: {
        format: 'iife',
        inlineDynamicImports: true,
        entryFileNames: 'assets/app.js',
        assetFileNames: 'assets/[name][extname]',
      },
    },
  },
});
