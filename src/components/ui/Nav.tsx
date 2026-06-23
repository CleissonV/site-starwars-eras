import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { navItems } from '../../constants/data'

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', handler)
    return () => window.removeEventListener('scroll', handler)
  }, [])

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled ? 'bg-[#03050a]/85 backdrop-blur-md border-b border-white/5' : 'bg-transparent'
      }`}
    >
      <nav className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <a href="#home" className="font-display font-black tracking-[0.3em] text-white text-sm">
          STAR<span style={{ color: '#3b82f6' }}>·</span>WARS
        </a>

        <ul className="hidden md:flex items-center gap-7">
          {navItems.map(item => (
            <li key={item.href}>
              <a
                href={item.href}
                className="text-[11px] font-cond tracking-[0.25em] uppercase text-white/45 hover:text-white transition-colors"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <button
          onClick={() => setOpen(!open)}
          className="md:hidden flex flex-col gap-1.5 p-2"
          aria-label="Menu"
        >
          <span className={`block w-5 h-px bg-white/70 transition-transform ${open ? 'rotate-45 translate-y-2' : ''}`} />
          <span className={`block w-5 h-px bg-white/70 transition-opacity ${open ? 'opacity-0' : ''}`} />
          <span className={`block w-5 h-px bg-white/70 transition-transform ${open ? '-rotate-45 -translate-y-2' : ''}`} />
        </button>
      </nav>

      {open && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden bg-[#03050a]/95 border-b border-white/10 px-6 py-4 flex flex-col gap-4"
        >
          {navItems.map(item => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="text-sm font-cond tracking-[0.2em] uppercase text-white/60 hover:text-white transition-colors"
            >
              {item.label}
            </a>
          ))}
        </motion.div>
      )}
    </header>
  )
}
