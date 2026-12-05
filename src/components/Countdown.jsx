import useCountdown from '../hooks/useCountdown.js'

export default function Countdown() {
  const t = useCountdown()
  if (t.done) return null
  const cells = [['days', t.d], ['hours', t.h], ['min', t.m], ['sec', t.s]]
  return (
    <div className="count" aria-label="Time until launch">
      {cells.map(([l, v]) => (
        <div key={l}><b><span className="tick" key={v}>{String(v).padStart(2, '0')}</span></b><small>{l}</small></div>
      ))}
    </div>
  )
}
