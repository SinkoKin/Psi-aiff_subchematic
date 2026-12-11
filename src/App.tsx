import { useEffect, useState } from 'react'
import Loader from './components/Loader'
import Nav from './components/Nav'
import Spine from './components/Spine'
import Hero from './components/Hero'
import Artist from './components/Artist'
import Music from './components/Music'
import Collective from './components/Collective'
import Events from './components/Events'
import Archive from './components/Archive'
import Contact from './components/Contact'
import Footer from './components/Footer'
import { navItems } from './data/site'
import { ambient } from './lib/ambient'
import { ScrollTrigger, lockScroll, startSmoothScroll } from './lib/scroll'
import { useActiveSection } from './hooks/useActiveSection'
import { useReducedMotion } from './hooks/useReducedMotion'
import { useReveals } from './hooks/useReveals'

const SECTION_IDS = ['hero', ...navItems.map((item) => item.id)]

export default function App() {
  const [booted, setBooted] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [ambientOn, setAmbientOn] = useState(false)
  const reduced = useReducedMotion()
  const active = useActiveSection(SECTION_IDS)

  useReveals(!reduced)

  useEffect(() => startSmoothScroll(reduced), [reduced])

  useEffect(() => {
    lockScroll(!booted || menuOpen)
    return () => lockScroll(false)
  }, [booted, menuOpen])

  useEffect(() => {
    if (!booted) return
    const timer = window.setTimeout(() => ScrollTrigger.refresh(), 400)
    return () => window.clearTimeout(timer)
  }, [booted])

  useEffect(() => {
    return () => ambient.stop()
  }, [])

  const toggleAmbient = async () => {
    if (ambientOn) {
      ambient.stop()
      setAmbientOn(false)
      return
    }
    const started = await ambient.start()
    setAmbientOn(started)
  }

  const silenceAmbient = () => {
    ambient.stop()
    setAmbientOn(false)
  }

  return (
    <>
      <Loader onReveal={() => setBooted(true)} />
      <Nav
        active={active}
        ambientOn={ambientOn}
        onToggleAmbient={toggleAmbient}
        menuOpen={menuOpen}
        onMenuChange={setMenuOpen}
      />
      <Spine active={active} />
      <div className={`app ${booted ? 'is-booted' : ''}`}>
        <main id="main">
          <Hero booted={booted} reduced={reduced} />
          <Artist />
          <Music onAudioStart={silenceAmbient} />
          <Collective />
          <Events reduced={reduced} />
          <Archive />
          <Contact />
        </main>
        <Footer />
      </div>
    </>
  )
}
