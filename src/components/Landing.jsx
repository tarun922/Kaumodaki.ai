import Hero from './Hero.jsx'
import Providers from './Providers.jsx'
import HowItWorks from './HowItWorks.jsx'
import DemoPlayground from './DemoPlayground.jsx'
import Features from './Features.jsx'
import FailoverDemo from './FailoverDemo.jsx'
import Tour from './Tour.jsx'
import Modes from './Modes.jsx'
import Agents from './Agents.jsx'
import Safety from './Safety.jsx'
import Roadmap from './Roadmap.jsx'
import DocsTeaser from './DocsTeaser.jsx'
import Downloads from './Downloads.jsx'
import GetStarted from './GetStarted.jsx'
import Faq from './Faq.jsx'

export default function Landing() {
  return (
    <main>
      <Hero /><Providers /><HowItWorks /><DemoPlayground /><Features /><FailoverDemo /><Tour />
      <Modes /><Agents /><Safety /><Roadmap /><DocsTeaser /><Downloads /><GetStarted /><Faq />
    </main>
  )
}
