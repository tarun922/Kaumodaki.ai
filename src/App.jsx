import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import Providers from './components/Providers.jsx'
import Modes from './components/Modes.jsx'
import Agents from './components/Agents.jsx'
import Safety from './components/Safety.jsx'
import GetStarted from './components/GetStarted.jsx'
import Tour from './components/Tour.jsx'
import HowItWorks from './components/HowItWorks.jsx'
import Downloads from './components/Downloads.jsx'
import ScrollBar from './components/ScrollBar.jsx'
import usePointerGlow from './hooks/usePointerGlow.js'
import Footer from './components/Footer.jsx'

export default function App() {
  usePointerGlow()
  return (
    <>
      <ScrollBar />
      <Navbar />
      <main>
        <Hero />
        <Providers />
        <HowItWorks />
        <Tour />
        <Modes />
        <Agents />
        <Safety />
        <Downloads />
        <GetStarted />
      </main>
      <Footer />
    </>
  )
}
