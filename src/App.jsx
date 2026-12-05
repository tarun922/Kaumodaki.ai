import Navbar from './components/Navbar.jsx'
import Banner from './components/Banner.jsx'
import ScrollBar from './components/ScrollBar.jsx'
import CursorGlow from './components/CursorGlow.jsx'
import CommandPalette from './components/CommandPalette.jsx'
import BackToTop from './components/BackToTop.jsx'
import Landing from './components/Landing.jsx'
import DocsPage from './components/docs/DocsPage.jsx'
import Footer from './components/Footer.jsx'
import usePointerGlow from './hooks/usePointerGlow.js'
import useHashRoute from './hooks/useHashRoute.js'

export default function App() {
  usePointerGlow()
  const route = useHashRoute()
  return (
    <>
      <Banner />
      <ScrollBar />
      <CursorGlow />
      <Navbar docs={route.docs} />
      {route.docs ? <DocsPage id={route.id} /> : <Landing />}
      <Footer />
      <CommandPalette />
      <BackToTop />
    </>
  )
}
