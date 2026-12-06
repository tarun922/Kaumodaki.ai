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
import NotFound from './components/NotFound.jsx'
import useLinkRouter from './hooks/useLinkRouter.js'
import useMeta from './hooks/useMeta.js'
import { useRoute } from './router.js'

export default function App() {
  usePointerGlow()
  const route = useRoute()
  useLinkRouter()
  useMeta(route)
  return (
    <>
      <Banner />
      <ScrollBar />
      <CursorGlow />
      <Navbar docs={route.page === 'docs'} />
      {route.page === 'home' ? <Landing /> : route.page === 'docs' ? <DocsPage id={route.id} /> : <NotFound />}
      <Footer />
      <CommandPalette />
      <BackToTop />
    </>
  )
}
