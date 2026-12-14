import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  site: 'https://haseef-lafeer.pages.dev',
  output: 'static',
  build: {
    inlineStylesheets: 'auto'
  }
});
