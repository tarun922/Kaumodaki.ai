// The progress bar's CSS animation drives autoplay: when it ends, onDone() moves on.
export default function ShotTabs({ shots, active, onPick, onDone, hold }) {
  return (
    <div className={`tabs ${hold ? 'hold' : ''}`} role="tablist">
      {shots.map(({ icon: Icon, label }, i) => (
        <button key={label} role="tab" aria-selected={i === active} className={i === active ? 'on' : ''} onClick={() => onPick(i)}>
          <Icon size={16} /> {label}
          {i === active && <i className="bar" onAnimationEnd={onDone} />}
        </button>
      ))}
    </div>
  )
}
