import { PROVIDERS } from '../data/content.js'
import Marquee from './Marquee.jsx'

export default function Providers() {
  return <section className="band"><Marquee items={PROVIDERS} label="Supported model providers" /></section>
}
