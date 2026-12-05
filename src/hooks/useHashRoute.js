import { useEffect, useState } from 'react'
// Tiny hash router: "#/docs" and "#/docs/<page>" show the docs, everything else is the landing page.
const parse = () => {
  const m = location.hash.match(/^#\/docs(?:\/([\w-]+))?/)
  return m ? { docs: true, id: m[1] || 'getting-started' } : { docs: false, id: null }
}
export default function useHashRoute() {
  const [route, setRoute] = useState(parse)
  useEffect(() => {
    const onChange = () => {
      const next = parse()
      setRoute(next)
      if (next.docs) window.scrollTo(0, 0)
      else if (/^#[\w-]+$/.test(location.hash)) setTimeout(() => document.querySelector(location.hash)?.scrollIntoView(), 60)
    }
    addEventListener('hashchange', onChange)
    return () => removeEventListener('hashchange', onChange)
  }, [])
  return route
}
