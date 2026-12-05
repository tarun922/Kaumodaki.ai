import { SHOTS } from '../data/shots.js'
import StoryRow from './StoryRow.jsx'
import Reveal from './Reveal.jsx'

export default function Tour() {
  return (
    <section className="section tour" id="tour">
      <Reveal>
        <h2>A tour of the real app</h2>
        <p className="sub">Every screen below is a screenshot of Kaumodaki, not a mock-up.</p>
      </Reveal>
      {SHOTS.map(s => <StoryRow key={s.src} shot={s} />)}
    </section>
  )
}
