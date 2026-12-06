import { useSyncExternalStore } from 'react'
import { PAGES } from './docs/index.js'
import { BASE } from './data/site.js'

// Real URLs (History API): "/", "/docs/", "/docs/<page>/". Search engines can crawl these.
let serverPath = '/'
export const setServerPath = p => { serverPath = p }

export function parsePath(p) {
  const rel = p.startsWith(BASE) ? p.slice(BASE.length) : p   // drop the /Kaumodaki.ai prefix
  const path = rel.replace(/\/+$/, '') || '/'
  if (path === '/') return { page: 'home', path }
  if (path === '/docs') return { page: 'docs', id: PAGES[0].id, alias: true, path }
  const m = path.match(/^\/docs\/([\w-]+)$/)
  if (m && PAGES.some(x => x.id === m[1])) return { page: 'docs', id: m[1], path }
  return { page: 'notfound', path }
}

const subscribe = cb => {
  addEventListener('popstate', cb); addEventListener('kd:nav', cb)
  return () => { removeEventListener('popstate', cb); removeEventListener('kd:nav', cb) }
}
const snapshot = () => location.pathname
const serverSnapshot = () => (typeof location !== 'undefined' ? location.pathname : serverPath)
export const useRoute = () => parsePath(useSyncExternalStore(subscribe, snapshot, serverSnapshot))

// Scroll to a #section. Far jumps are instant, because smooth-scrolling across a long page while
// content above it changes height makes the browser stop short of the target.
function jumpTo(hash) {
  const el = document.getElementById(hash.slice(1))
  if (!el) return
  const far = Math.abs(el.getBoundingClientRect().top) > innerHeight * 2
  el.scrollIntoView({ behavior: far ? 'instant' : 'smooth', block: 'start' })
}

// Go to an internal URL without reloading, then scroll to the hash or the top.
export function navigate(href) {
  const u = new URL(href, location.href)
  if (u.pathname === location.pathname) {
    if (u.hash) { history.pushState({}, '', u.pathname + u.hash); jumpTo(u.hash) }
    else scrollTo({ top: 0, behavior: 'smooth' })
    return
  }
  history.pushState({}, '', u.pathname + u.hash)
  dispatchEvent(new Event('kd:nav'))
  setTimeout(() => (u.hash ? jumpTo(u.hash) : scrollTo(0, 0)), 60)
}
