import { useEffect, useState } from 'react'
import { L } from '../../data/site.js'
import { slug } from '../../docs/slug.js'

// "On this page" list that highlights the section currently in view.
export default function DocToc({ page }) {
  const heads = page.blocks.filter(b => b.t === 'h').map(b => b.x)
  const [active, setActive] = useState('')
  useEffect(() => {
    const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && setActive(e.target.id)), { rootMargin: '-90px 0px -65% 0px' })
    heads.forEach(h => { const el = document.getElementById(slug(h)); el && io.observe(el) })
    return () => io.disconnect()
  }, [page.id])
  return heads.length < 2 ? null : (
    <aside className="dtoc"><h4>On this page</h4>
      {heads.map(h => <a key={h} href={L(`/docs/${page.id}/`)} onClick={e => { e.preventDefault(); document.getElementById(slug(h))?.scrollIntoView({ behavior: 'smooth' }) }} className={active === slug(h) ? 'on' : ''}>{h}</a>)}
    </aside>
  )
}
