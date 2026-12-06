import { SITE_URL, REPO_URL, LAUNCH } from './data/site.js'
import { PAGES } from './docs/index.js'

export const HOME_TITLE = 'Kaumodaki.ai: Open-Source AI Coding Agent + IDE'
export const HOME_DESC = `Kaumodaki is a free, open-source AI coding agent and IDE in one. Use free models or Ollama with your own keys, and review every change before it touches your repo. Launching ${LAUNCH.label}.`

const crumbs = items => ({
  '@context': 'https://schema.org', '@type': 'BreadcrumbList',
  itemListElement: items.map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: SITE_URL + path })),
})

// Everything a page needs in <head>: title, description, canonical path, robots, structured data.
export function getMeta(route) {
  if (route.page === 'docs') {
    const p = PAGES.find(x => x.id === route.id)
    const path = `/docs/${p.id}/`
    return {
      title: `${p.title} | Kaumodaki docs`, desc: p.summary, path, robots: 'index,follow',
      jsonld: [
        crumbs([['Home', '/'], ['Docs', '/docs/'], [p.title, path]]),
        { '@context': 'https://schema.org', '@type': 'TechArticle', headline: p.title, description: p.summary, url: SITE_URL + path, inLanguage: 'en', isPartOf: { '@type': 'WebSite', name: 'Kaumodaki.ai', url: SITE_URL } },
      ],
    }
  }
  if (route.page === 'notfound') return { title: 'Page not found | Kaumodaki.ai', desc: 'This page does not exist.', path: '/', robots: 'noindex,follow', jsonld: [] }
  return {
    title: HOME_TITLE, desc: HOME_DESC, path: '/', robots: 'index,follow',
    jsonld: [
      { '@context': 'https://schema.org', '@type': 'WebSite', name: 'Kaumodaki.ai', url: SITE_URL + '/' },
      { '@context': 'https://schema.org', '@type': 'SoftwareApplication', name: 'Kaumodaki', alternateName: 'Kaumodaki.ai', url: SITE_URL + '/', description: HOME_DESC,
        applicationCategory: 'DeveloperApplication', image: SITE_URL + '/icon-512.png', operatingSystem: 'Windows, macOS, Linux', license: 'https://opensource.org/licenses/BSD-3-Clause', sameAs: [REPO_URL],
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' } },
    ],
  }
}

// Client side: keep <head> in sync when the user navigates without a page load.
export function applyMeta(m) {
  const url = SITE_URL + m.path
  const set = (sel, attr, val) => document.head.querySelector(sel)?.setAttribute(attr, val)
  document.title = m.title
  set('meta[name="description"]', 'content', m.desc)
  set('meta[name="robots"]', 'content', m.robots)
  set('link[rel="canonical"]', 'href', url)
  set('meta[property="og:title"]', 'content', m.title); set('meta[property="og:description"]', 'content', m.desc); set('meta[property="og:url"]', 'content', url)
  set('meta[name="twitter:title"]', 'content', m.title); set('meta[name="twitter:description"]', 'content', m.desc)
  document.head.querySelectorAll('script[data-jsonld]').forEach(n => n.remove())
  m.jsonld.forEach(o => { const s = document.createElement('script'); s.type = 'application/ld+json'; s.dataset.jsonld = ''; s.textContent = JSON.stringify(o); document.head.appendChild(s) })
}
