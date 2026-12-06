import { useMemo, useState } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { L } from '../../data/site.js'
import { PAGES } from '../../docs/index.js'
import DocsSidebar from './DocsSidebar.jsx'
import DocBlock from './DocBlock.jsx'
import DocToc from './DocToc.jsx'

export default function DocsPage({ id }) {
  const [query, setQuery] = useState('')
  const i = Math.max(0, PAGES.findIndex(p => p.id === id))
  const page = PAGES[i], prev = PAGES[i - 1], next = PAGES[i + 1]
  const matches = useMemo(() => {
    const q = query.trim().toLowerCase()
    return new Set(PAGES.filter(p => !q || (p.title + p.summary + JSON.stringify(p.blocks)).toLowerCase().includes(q)).map(p => p.id))
  }, [query])
  return (
    <div className="docs">
      <DocsSidebar activeId={page.id} query={query} setQuery={setQuery} matches={matches} />
      <article className="dbody" key={page.id}>
        <p className="dcrumb"><a href={L('/docs/')}>Docs</a> / {page.title}</p>
        <h1>{page.title}</h1>
        <p className="dlead">{page.summary}</p>
        {page.blocks.map((b, k) => <DocBlock key={k} b={b} />)}
        <div className="dpager">
          {prev ? <a href={L(`/docs/${prev.id}/`)}><ArrowLeft size={16} /><span><small>Previous</small>{prev.title}</span></a> : <i />}
          {next ? <a href={L(`/docs/${next.id}/`)} className="r"><span><small>Next</small>{next.title}</span><ArrowRight size={16} /></a> : <i />}
        </div>
      </article>
      <DocToc page={page} />
    </div>
  )
}
