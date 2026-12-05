import { useEffect, useState } from 'react'
import { Check, GitMerge, RotateCcw } from 'lucide-react'
import { DEMOS } from '../data/demos.js'
import useReveal from '../hooks/useReveal.js'
import Reveal from './Reveal.jsx'

export default function DemoPlayground() {
  const [sel, setSel] = useState(0)
  const [run, setRun] = useState(0)
  const [n, setN] = useState(0)
  const [applied, setApplied] = useState(false)
  const [ref, seen] = useReveal(0.25)
  const d = DEMOS[sel]
  useEffect(() => {
    setN(0); setApplied(false)
    if (!seen) return
    const t = setInterval(() => setN(x => (x > d.steps.length ? x : x + 1)), 850)
    return () => clearInterval(t)
  }, [sel, run, seen])
  const done = n > d.steps.length
  return (
    <section className="section" id="demo">
      <Reveal><h2>Watch a run, step by step</h2><p className="sub">Pick a task. This is a scripted example of what Kaumodaki shows you, not a live run.</p></Reveal>
      <div ref={ref} className={`reveal demo ${seen ? 'in' : ''}`}>
        <div className="demo-tabs">
          {DEMOS.map(({ icon: Icon, label }, i) => (
            <button key={label} className={i === sel ? 'on' : ''} onClick={() => setSel(i)}><Icon size={15} /> {label}</button>
          ))}
        </div>
        <div className="demo-win">
          <p className="dl you"><b>You</b>{d.prompt}</p>
          {d.steps.slice(0, Math.min(n, d.steps.length)).map(([w, t], k) => <p className="dl" key={`${sel}-${run}-${k}`}><b>{w}</b>{t}</p>)}
          {!done && <p className="dl typing"><i /><i /><i /></p>}
          {done && (
            <div className="ddiff">
              <p className="ddiff-h">{d.files.length} file{d.files.length > 1 ? 's' : ''} changed, waiting for you</p>
              <ul>{d.files.map(([f, a, r]) => <li key={f}><span>{f}</span><em><i className="a">+{a}</i>{r > 0 && <i className="r">-{r}</i>}</em></li>)}</ul>
              <pre>{d.diff.map(([s, t], k) => <span key={k} className={s === '+' ? 'add' : 'rem'}>{s} {t}{'\n'}</span>)}</pre>
              <div className="ddiff-act">
                <button className="btn btn-gold" onClick={() => setApplied(true)} disabled={applied}>
                  {applied ? <><Check size={16} /> Applied to your project</> : <><GitMerge size={16} /> Apply {d.files.length} file{d.files.length > 1 ? 's' : ''}</>}
                </button>
                <button className="btn btn-ghost" onClick={() => setRun(r => r + 1)}><RotateCcw size={15} /> Replay</button>
              </div>
              {applied && <small>Copied as plain, uncommitted edits. Your branch and history are untouched.</small>}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
