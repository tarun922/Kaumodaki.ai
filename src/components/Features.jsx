import { FEATURES, CHIPS_A, CHIPS_B } from '../data/features.js'
import Reveal from './Reveal.jsx'
import Marquee from './Marquee.jsx'

export default function Features() {
  return (
    <>
      <section className="section" id="features">
        <Reveal><h2>Packed with things you will actually use</h2><p className="sub">Not a chat box with a logo. A full toolbox, built around free models and your own machine.</p></Reveal>
        <div className="bento">
          {FEATURES.map(({ icon: Icon, title, text, wide }, i) => (
            <Reveal key={title} delay={(i % 4) * 90} className={wide ? 'span2' : ''}>
              <article className="card"><span className="ico"><Icon size={22} /></span><h3>{title}</h3><p>{text}</p></article>
            </Reveal>
          ))}
        </div>
        <Reveal><p className="more-title">And a lot more</p></Reveal>
      </section>
      <div className="chips"><Marquee pill items={CHIPS_A} /><Marquee pill reverse items={CHIPS_B} /></div>
    </>
  )
}
