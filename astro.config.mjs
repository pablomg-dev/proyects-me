// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// Static personal site — no SSR adapter.
export default defineConfig({
  output: 'static',
  vite: {
    plugins: [tailwindcss()],
  },
});