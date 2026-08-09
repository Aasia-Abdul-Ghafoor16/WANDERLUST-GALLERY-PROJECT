import { defineConfig } from 'vite';

export default defineConfig({
  build: {
    assetsInlineLimit: 0 // keep images as real files, never base64-inline them
  }
});
