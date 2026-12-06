import { renderToString } from 'react-dom/server'
import App from './App.jsx'
import { setServerPath, parsePath } from './router.js'
import { PAGES } from './docs/index.js'
import { getMeta } from './seo.js'
import { SITE_URL } from './data/site.js'

// Used by scripts/prerender.mjs at build time: one static HTML file per URL.
export const render = path => { setServerPath(path); return renderToString(<App />) }
export const routes = () => ['/', '/docs/', ...PAGES.map(p => `/docs/${p.id}/`)]
export { getMeta, parsePath, SITE_URL, PAGES }
