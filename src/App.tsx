import { useEffect, useState } from 'react'
import Navbar from './components/layout/Navbar'
import LoadingScreen from './components/layout/LoadingScreen'
import About from './components/sections/About'
import Contact from './components/sections/Contact'
import Departments from './components/sections/Departments'
import FAQ from './components/sections/FAQ'
import Home from './components/sections/Home'
import Informant from './components/sections/Informant'
import Media from './components/sections/Media'
import MostWanted from './components/sections/MostWanted'
import News from './components/sections/News'
import Recruitment from './components/sections/Recruitment'
import HudOverlay from './components/ui/HudOverlay'

export default function App() {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const id = window.setTimeout(() => setLoading(false), 1400)
    return () => window.clearTimeout(id)
  }, [])

  return (
    <div className="min-h-screen bg-ink text-white">
      <HudOverlay />
      <LoadingScreen show={loading} />
      <Navbar />
      <main>
        <Home />
        <About />
        <Recruitment />
        <Informant />
        <Departments />
        <MostWanted />
        <News />
        <Media />
        <FAQ />
        <Contact />
      </main>
      <footer className="border-t border-white/10 px-4 py-6 text-center text-xs uppercase tracking-[0.2em] text-slate-400 md:px-8">
        FIB Public Portal • Federal Investigation Bureau
      </footer>
    </div>
  )
}
