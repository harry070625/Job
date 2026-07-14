import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import { execSync } from 'child_process';

const isChrome = process.env.BROWSER === 'chrome';

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  build: {
    outDir: 'dist',
    minify: 'terser',
    sourcemap: false,
    rollupOptions: {
      input: {
        popup: path.resolve(__dirname, 'src/popup.html'),
        options: path.resolve(__dirname, 'src/pages/options.html'),
        offscreen: path.resolve(__dirname, 'src/offscreen/offscreen.html'),
        background: path.resolve(__dirname, 'src/background/worker.ts'),
        content: path.resolve(__dirname, 'src/content/script.ts'),
      },
      output: {
        entryFileNames: '[name].js',
        chunkFileNames: 'chunks/[name]-[hash].js',
        assetFileNames: 'assets/[name]-[hash][extname]',
      },
    },
  },
  define: {
    'process.env.REACT_APP_VERSION': JSON.stringify(process.env.npm_package_version),
  },
});
