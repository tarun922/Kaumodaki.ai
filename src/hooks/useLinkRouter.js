import { useEffect } from 'react'
import { navigate } from '../router.js'
import { BASE } from '../data/site.js'
// Turns clicks on internal <a href="/..."> links into in-page navigation.
export default function useLinkRouter() {
  useEffect(() => {
    const onClick = e => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
      const a = e.target.closest?.('a[href]')
      if (!a || a.target) return
      const href = a.getAttribute('href')
      if (!href || !href.startsWith(`${BASE}/`) || href.startsWith('//')) return
      e.preventDefault(); navigate(href)
    }
    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [])
}
