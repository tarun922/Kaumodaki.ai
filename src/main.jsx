import React from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import App from './App.jsx'
import './styles/base.css'
import './styles/nav.css'
import './styles/hero.css'
import './styles/sections.css'
import './styles/footer.css'
import './styles/motion.css'
import './styles/tour.css'
import './styles/extra.css'
import './styles/more.css'
import './styles/docs.css'
import './styles/polish.css'
import './styles/glass.css'

const root = document.getElementById('root')
// The built site ships pre-rendered HTML, so attach to it. In dev there is none, so render fresh.
if (root.hasChildNodes()) hydrateRoot(root, <App />)
else createRoot(root).render(<App />)
