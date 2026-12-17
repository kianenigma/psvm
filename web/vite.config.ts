import { defineConfig } from 'vitest/config';

/**
 * Content-Security-Policy of the built site: scripts only from the site itself and Simple Analytics, network only to
 * the site, the GitHub API, raw files and Simple Analytics, fonts only from Google Fonts. Build-only, since the dev
 * server needs inline styles and a websocket for hot reload.
 */
const CSP = [
  "default-src 'self'",
  "script-src 'self' https://scripts.simpleanalyticscdn.com",
  "style-src 'self' https://fonts.googleapis.com",
  'font-src https://fonts.gstatic.com',
  "img-src 'self' data: https://queue.simpleanalyticscdn.com",
  "connect-src 'self' https://api.github.com https://raw.githubusercontent.com https://queue.simpleanalyticscdn.com",
  "base-uri 'none'",
  "form-action 'none'",
].join('; ');

export default defineConfig({
  // Relative asset paths, so the site works under the GitHub Pages sub-path.
  base: './',
  plugins: [
    {
      name: 'csp',
      apply: 'build',
      transformIndexHtml: () => [{ tag: 'meta', attrs: { 'http-equiv': 'Content-Security-Policy', content: CSP }, injectTo: 'head-prepend' }],
    },
  ],
  test: {
    environment: 'node',
    testTimeout: 120_000,
  },
});
