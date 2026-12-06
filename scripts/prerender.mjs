// Runs after `vite build`: writes one finished HTML file per URL (with real content, title,
// canonical, social tags and structured data), plus sitemap.xml, 404.html and llms.txt.
import fs from 'node:fs'
import path from 'node:path'
import { render, routes, getMeta, parsePath, SITE_URL, PAGES } from '../dist-ssr/entry-server.js'

const dist = 'dist'
const tpl = fs.readFileSync(`${dist}/index.html`, 'utf8')
const esc = s => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
const today = new Date().toISOString().slice(0, 10)

function build(urlPath, ssrPath = urlPath) {
  const route = parsePath(ssrPath)
  const m = getMeta(route)
  const ld = m.jsonld.map(o => `<script type="application/ld+json" data-jsonld>${JSON.stringify(o).replace(/</g, '\\u003c')}</script>`).join('\n')
  return tpl
    .replaceAll('__TITLE__', esc(m.title)).replaceAll('__DESC__', esc(m.desc)).replaceAll('__ROBOTS__', m.robots)
    .replaceAll('__URL__', SITE_URL + m.path).replaceAll('__SITE__', SITE_URL)
    .replace('<!--jsonld-->', ld).replace('<!--app-html-->', render(ssrPath))
}
function write(file, html) { fs.mkdirSync(path.dirname(file), { recursive: true }); fs.writeFileSync(file, html) }

const urls = []
for (const r of routes()) {
  const file = r === '/' ? `${dist}/index.html` : `${dist}${r}index.html`
  write(file, build(r))
  if (r !== '/docs/') urls.push(r)  // /docs/ repeats the first guide, so it is not listed
}
write(`${dist}/404.html`, build('/404', '/page-not-found'))

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map(u => `  <url><loc>${SITE_URL}${u}</loc><lastmod>${today}</lastmod></url>`).join('\n')}\n</urlset>\n`
write(`${dist}/sitemap.xml`, sitemap)

const llms = `# Kaumodaki.ai\n\n> Kaumodaki is a free, open-source AI coding agent and IDE in one. Bring your own keys (free tiers or Ollama), work in a safe copy of your project, and review every change before it touches your repo.\n\n## Docs\n\n${PAGES.map(p => `- [${p.title}](${SITE_URL}/docs/${p.id}/): ${p.summary}`).join('\n')}\n`
write(`${dist}/llms.txt`, llms)
console.log(`prerendered ${urls.length + 1} pages + 404, sitemap.xml, llms.txt`)
