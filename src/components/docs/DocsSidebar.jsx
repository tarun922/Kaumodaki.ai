import { useEffect, useRef } from 'react'
import { Search } from 'lucide-react'
import { L } from '../../data/site.js'
import { GROUPS, PAGES } from '../../docs/index.js'

export default function DocsSidebar({ activeId, query, setQuery, matches }) {
  const input = useRef(null)
  useEffect(() => {
    const onKey = e => { if (e.key === '/' && document.activeElement?.tagName !== 'INPUT') { e.preventDefault(); input.current?.focus() } }
    addEventListener('keydown', onKey)
    return () => removeEventListener('keydown', onKey)
  }, [])
  return (
    <aside className="dside">
      <label className="dsearch"><Search size={15} /><input ref={input} value={query} onChange={e => setQuery(e.target.value)} placeholder="Search docs" /><kbd>/</kbd></label>
      {GROUPS.map(g => {
        const pages = g.ids.map(id => PAGES.find(p => p.id === id)).filter(p => matches.has(p.id))
        return pages.length ? (
          <nav key={g.title}>
            <h4>{g.title}</h4>
            {pages.map(p => <a key={p.id} href={L(`/docs/${p.id}/`)} className={p.id === activeId ? 'on' : ''}><p.icon size={15} />{p.title}</a>)}
          </nav>
        ) : null
      })}
      {!matches.size && <p className="dnone">Nothing matches that.</p>}
    </aside>
  )
}
