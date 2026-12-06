// Renders `code` spans and [text](url) links inside a plain string.
const LINK = /(\[[^\]]+\]\([^)]+\))/
const renderText = (text, k) =>
  text.split(LINK).map((p, i) => {
    const m = p.match(/^\[([^\]]+)\]\(([^)]+)\)$/)
    return m ? <a key={`${k}-${i}`} href={m[2]} target="_blank" rel="noreferrer" className="dlink">{m[1]}</a> : p
  })
export default function Inline({ text }) {
  return text.split('`').map((p, i) => (i % 2 ? <code key={i}>{p}</code> : <span key={i}>{renderText(p, i)}</span>))
}
