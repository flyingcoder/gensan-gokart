import { defineConfig } from 'astro/config';
import netlify from '@astrojs/netlify';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  output: 'static',
  // Build optimized images into dist/ instead of routing them through Netlify's
  // Image CDN (/.netlify/images), which only exists on Netlify and breaks local builds.
  adapter: netlify({ imageCDN: false }),
  site: 'https://gensan-gokart.com',
  // Match the canonical URLs (/about/) so internal links never hit a redirect.
  trailingSlash: 'always',
  integrations: [sitemap()],
  vite: {
    plugins: [tailwindcss()],
  },
});
