export default function Marquee({ items, reverse = false, pill = false, label }) {
  const loop = [...items, ...items]
  return (
    <div className={`marquee ${pill ? 'pills' : ''}`} aria-label={label}>
      <div className={`track ${reverse ? 'rev' : ''}`}>{loop.map((p, i) => <span key={i}>{p}</span>)}</div>
    </div>
  )
}
