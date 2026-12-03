import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://aktiv-aurskog-redesign.vercel.app',
  build: { format: 'directory' },
  scopedStyleStrategy: 'class',
});
