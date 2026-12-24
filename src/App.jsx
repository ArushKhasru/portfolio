import { useCallback, useEffect, useRef, useState } from 'react'
import './App.css'
import Footer from './components/Footer'
import Header from './components/Header'
import Router from './components/Router'
import Starfield from './components/Starfield'
import StartupLoader from './components/StartupLoader'
import { useRouter } from './hooks/useRouter'
import useTypedTitle from './hooks/useTypedTitle'
import About from './pages/About'
import Experience from './pages/Experience'
import NotFound from './pages/NotFound'
import OpenSource from './pages/OpenSource'
import Projects from './pages/Projects'
import Skills from './pages/Skills'

const pages = {
  '/': { Page: About, title: 'Arush Khasru | Full-stack & AI Developer' },
  '/projects': { Page: Projects, title: 'Projects | Arush Khasru' },
  '/open-source': { Page: OpenSource, title: 'Open source | Arush Khasru' },
  '/experience': { Page: Experience, title: 'Experience | Arush Khasru' },
  '/skills': { Page: Skills, title: 'Skills | Arush Khasru' },
}

const missingPage = { Page: NotFound, title: 'Page not found | Arush Khasru' }

function getInitialLoaderVisibility() {
  if (typeof window === 'undefined' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return false
  }
  try {
    return window.sessionStorage.getItem('portfolio-name-intro-seen') !== 'true'
  } catch {
    return false
  }
}

function Site() {
  const { path } = useRouter()
  const { Page, title } = pages[path] ?? missingPage
  const mainRef = useRef(null)
  const previousPathRef = useRef(path)

  useTypedTitle(title)

  useEffect(() => {
    // Move keyboard and screen-reader users to the new page, but not on first load.
    if (previousPathRef.current !== path) {
      mainRef.current.focus({ preventScroll: true })
      previousPathRef.current = path
    }
  }, [path])

  return (
    <div className="night-sky">
      <Starfield />
      <Header />
      <div className="page">
        <main ref={mainRef} tabIndex={-1}>
          <div key={path} className="route-stage">
            <Page />
          </div>
        </main>
        <Footer />
      </div>
    </div>
  )
}

export default function App() {
  const [showNameIntro, setShowNameIntro] = useState(getInitialLoaderVisibility)

  const finishIntro = useCallback(() => {
    try {
      window.sessionStorage.setItem('portfolio-name-intro-seen', 'true')
    } catch {
      // The intro simply plays again if storage is turned off.
    }
    setShowNameIntro(false)
  }, [])

  if (showNameIntro) {
    return <StartupLoader onComplete={finishIntro} />
  }

  return (
    <Router>
      <Site />
    </Router>
  )
}
