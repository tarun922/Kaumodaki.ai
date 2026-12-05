import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { FAQ } from '../data/faq.js'
import Reveal from './Reveal.jsx'

export default function Faq() {
  const [open, setOpen] = useState(0)
  return (
    <section className="section" id="faq">
      <Reveal><h2>Questions</h2></Reveal>
      <div className="faqs">
        {FAQ.map(([q, a], i) => (
          <div className={`faq ${open === i ? 'open' : ''}`} key={q}>
            <button onClick={() => setOpen(open === i ? -1 : i)} aria-expanded={open === i}>{q}<ChevronDown size={18} /></button>
            <div className="ans"><div><p>{a}</p></div></div>
          </div>
        ))}
      </div>
    </section>
  )
}
