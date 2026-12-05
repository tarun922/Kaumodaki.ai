import { useState } from 'react'
import { SHOTS } from '../data/shots.js'
import ShotTabs from './ShotTabs.jsx'
import ShotFrame from './ShotFrame.jsx'
import Reveal from './Reveal.jsx'

export default function Screenshots() {
  const [i, setI] = useState(0)
  const [hold, setHold] = useState(false)
  const next = () => setI(n => (n + 1) % SHOTS.length)
  return (
    <section className="section" id="see">
      <Reveal><h2>See it work</h2><p className="sub">Real screenshots from the app. Hover to pause, click to jump.</p></Reveal>
      <Reveal delay={120}>
        <div onPointerEnter={() => setHold(true)} onPointerLeave={() => setHold(false)}>
          <ShotTabs shots={SHOTS} active={i} onPick={setI} onDone={next} hold={hold} />
          <ShotFrame shot={SHOTS[i]} />
        </div>
      </Reveal>
    </section>
  )
}
