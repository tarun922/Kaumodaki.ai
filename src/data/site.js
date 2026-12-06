// Change these in ONE place after you rename the repo.
export const SITE = {
  name: 'Kaumodaki',
  domain: 'Kaumodaki.ai',
  repo: 'tarun922/Kaumodaki.ai',
}
export const REPO_URL = `https://github.com/${SITE.repo}`
export const RELEASES_URL = `${REPO_URL}/releases/latest`
// Launch moment (midnight IST). The site flips to "live" automatically after this.
export const LAUNCH = { iso: '2026-12-15T00:00:00+05:30', label: '15 December 2026' }
// Public address of the site. Used for canonical links, the sitemap and social previews.
// GitHub Pages project site: https://<user>.github.io/<repo>/  (a sub-path, not the domain root).
// Moving to a custom domain later? Build with SITE_BASE=/ and VITE_SITE_URL=https://yourdomain
export const SITE_URL = (import.meta.env.VITE_SITE_URL || 'https://tarun922.github.io/Kaumodaki.ai').replace(/\/$/, '')
export const BASE = import.meta.env.BASE_URL.replace(/\/$/, '')   // '/Kaumodaki.ai' or ''
export const L = path => BASE + path                              // L('/docs/') -> '/Kaumodaki.ai/docs/'
