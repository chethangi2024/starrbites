import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

const REDIRECT_PATHS = new Set([
  '/nri/',
  '/about-us/',
  '/our-team/',
  '/sustainability/',
  '/contact-us/',
  '/blog/',
  '/latest-news/',
  '/latest-trends-insights/',
  '/404/',
]);

export default defineConfig({
  output: 'static',
  site: 'https://www.starrbites.com',
  compressHTML: true,
  // keeps scripts in separate files so the Content-Security-Policy can block inline scripts
  vite: { build: { assetsInlineLimit: 0 } },
  integrations: [
    sitemap({
      filter: (page) => {
        const pathname = new URL(page).pathname;
        const normalized = pathname.endsWith('/') ? pathname : `${pathname}/`;
        return !REDIRECT_PATHS.has(normalized);
      },
    }),
  ],
  redirects: {
    '/nri': '/investors',
    '/about-us': '/about',
    '/our-team': '/about',
    '/sustainability': '/about',
    '/contact-us': '/contact',
    '/blog': '/insights',
    '/latest-news': '/insights',
    '/latest-trends-insights': '/insights',
  },
});
