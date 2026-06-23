import { useEffect, useState } from 'react'
import StarCanvas from './components/ui/StarCanvas'
import Nav from './components/ui/Nav'
import Hero from './sections/Hero'
import OpeningCrawl from './sections/OpeningCrawl'
import Eras from './sections/Eras'
import Footer from './sections/Footer'

export default function App() {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const update = () => {
      const total = document.documentElement.scrollHeight - window.innerHeight
      setProgress(total > 0 ? (window.scrollY / total) * 100 : 0)
    }
    window.addEventListener('scroll', update)
    return () => window.removeEventListener('scroll', update)
  }, [])

  return (
    <>
      <div
        className="fixed top-0 left-0 z-[100] h-px"
        style={{ width: `${progress}%`, background: 'linear-gradient(90deg, #3b82f6, #a855f7, #ef4444, #22c55e)' }}
      />
      <StarCanvas />
      <Nav />
      <main className="relative">
        <Hero />
        <OpeningCrawl />
        <Eras />
        <Footer />
      </main>
    </>
  )
}
