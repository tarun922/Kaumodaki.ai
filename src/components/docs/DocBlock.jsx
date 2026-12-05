import { Info, Lightbulb, TriangleAlert } from 'lucide-react'
import Inline from './Inline.jsx'
import CodeBlock from './CodeBlock.jsx'
import { slug } from '../../docs/slug.js'

const NOTE = { tip: Lightbulb, warn: TriangleAlert, info: Info }

// One renderer for every block type used in src/docs/*.js
export default function DocBlock({ b }) {
  if (b.t === 'h') return <h2 id={slug(b.x)}>{b.x}</h2>
  if (b.t === 'p') return <p><Inline text={b.x} /></p>
  if (b.t === 'code') return <CodeBlock code={b.x} lang={b.lang} />
  if (b.t === 'list') return <ul>{b.items.map(i => <li key={i}><Inline text={i} /></li>)}</ul>
  if (b.t === 'steps') return <ol className="dsteps">{b.items.map(([t, x]) => <li key={t}><b>{t}</b><span><Inline text={x} /></span></li>)}</ol>
  if (b.t === 'note') { const I = NOTE[b.kind || 'info']; return <aside className={`dnote ${b.kind || 'info'}`}><I size={18} /><p><Inline text={b.x} /></p></aside> }
  if (b.t === 'table') return (
    <div className="dtable"><table>
      <thead><tr>{b.head.map(h => <th key={h}>{h}</th>)}</tr></thead>
      <tbody>{b.rows.map((r, i) => <tr key={i}>{r.map((c, j) => <td key={j}><Inline text={c} /></td>)}</tr>)}</tbody>
    </table></div>
  )
  return null
}
