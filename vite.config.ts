import { defineConfig } from 'vite';
import { svelte } from '@sveltejs/vite-plugin-svelte';

export default defineConfig({
  plugins: [svelte({ emitCss: false })],
  build: {
    lib: {
      entry: 'src/index.ts',
      name: 'MemoryGame',
      formats: ['es', 'umd'],
      fileName: 'index',
    },
  },
});
