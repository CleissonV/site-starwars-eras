import { useRef, useState } from 'react'
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion'
import { FaPlay, FaTimes } from 'react-icons/fa'
import type { Era } from '../types'
import SaberDivider from '../components/ui/SaberDivider'
import CharacterCard from '../components/ui/CharacterCard'

interface Props {
  era: Era
  align: 'left' | 'right'
}

export default function EraBlock({ era, align }: Props) {
  const ref = useRef<HTMLDivElement>(null)
  const [trailerOpen, setTrailerOpen] = useState(false)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })

  const indexY = useTransform(scrollYProgress, [0, 1], ['30%', '-30%'])
  const posterY = useTransform(scrollYProgress, [0, 1], ['14%', '-14%'])
  const glowOpacity = useTransform(scrollYProgress, [0, 0.5, 1], [0, 0.6, 0])

  return (
    <section
      id={era.id}
      ref={ref}
      className="relative py-28 sm:py-36 overflow-hidden"
      style={{ ['--saber' as string]: era.saber }}
    >
      {/* Era-colored nebula glow */}
      <motion.div
        style={{ opacity: glowOpacity, background: `radial-gradient(circle at ${align === 'left' ? '20%' : '80%'} 40%, ${era.glow}, transparent 60%)` }}
        className="absolute inset-0 pointer-events-none"
      />

      {/* Giant ghost numeral */}
      <motion.span
        style={{ y: indexY, color: era.saber }}
        className="pointer-events-none select-none absolute top-1/2 -translate-y-1/2 font-display font-black opacity-[0.06]"
        aria-hidden="true"
      >
        <span
          className={align === 'left' ? 'block text-right pr-[5vw]' : 'block text-left pl-[5vw]'}
          style={{ fontSize: 'clamp(12rem, 38vw, 40rem)', lineHeight: 0.8 }}
        >
          {era.index}
        </span>
      </motion.span>

      <div className="relative z-10 max-w-6xl mx-auto px-6 sm:px-10">
        <div className={`flex flex-col lg:flex-row items-center gap-10 lg:gap-16 ${align === 'right' ? 'lg:flex-row-reverse' : ''}`}>
          {/* Official key art poster */}
          <motion.figure style={{ y: posterY }} className="shrink-0 w-[240px] sm:w-[280px] float-slow">
            <div
              className="relative overflow-hidden rounded-md"
              style={{ border: `1px solid ${era.saber}`, boxShadow: `0 0 30px ${era.glow}` }}
            >
              <img
                src={`/posters/${era.id}.jpg`}
                alt={`Pôster oficial — ${era.subtitle}`}
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
            <figcaption className="mt-2 text-[9px] font-cond tracking-[0.2em] uppercase text-white/25 text-center">
              Pôster oficial © Lucasfilm / Disney
            </figcaption>
          </motion.figure>

          {/* Text */}
          <div className="max-w-2xl">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-3 text-[11px] font-cond tracking-[0.35em] uppercase mb-4"
            style={{ color: era.saber }}
          >
            <span className="w-7 h-px" style={{ background: era.saber }} />
            Capítulo {era.index} · {era.period}
          </motion.p>

          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.05 }}
            className="font-display font-black text-white leading-none mb-3"
            style={{ fontSize: 'clamp(2.4rem, 7vw, 5rem)' }}
          >
            {era.name}
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15 }}
            className="saber-text font-cond text-lg tracking-[0.2em] uppercase mb-2"
          >
            {era.subtitle}
          </motion.p>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-[11px] font-cond tracking-[0.3em] uppercase text-white/30 mb-8"
          >
            Sistema · {era.planet}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.25 }}
            className="text-white/60 leading-relaxed text-base sm:text-lg font-cond mb-8"
          >
            {era.description}
          </motion.p>

          <motion.button
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            onClick={() => setTrailerOpen(true)}
            className="inline-flex items-center gap-3 px-7 py-3.5 rounded-sm font-cond text-sm tracking-[0.2em] uppercase text-white transition-transform hover:scale-105"
            style={{ border: `1px solid ${era.saber}`, boxShadow: `0 0 20px ${era.glow}` }}
          >
            <FaPlay style={{ color: era.saber, fontSize: '0.7rem' }} />
            Assistir Trailer
          </motion.button>
          </div>
        </div>

        <SaberDivider color={era.saber} />

        {/* Characters */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {era.characters.map((c, i) => (
            <CharacterCard key={c.name} character={c} index={i} />
          ))}
        </div>
      </div>

      {/* Trailer modal */}
      <AnimatePresence>
        {trailerOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[200] flex items-center justify-center p-4 sm:p-10"
            style={{ background: 'rgba(0,0,0,0.93)' }}
            onClick={() => setTrailerOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full max-w-4xl"
              onClick={e => e.stopPropagation()}
              style={{ ['--saber' as string]: era.saber }}
            >
              <button
                onClick={() => setTrailerOpen(false)}
                className="absolute -top-10 right-0 text-white/50 hover:text-white transition-colors flex items-center gap-2 text-xs font-cond tracking-widest uppercase"
              >
                Fechar <FaTimes />
              </button>
              <div
                className="aspect-video rounded overflow-hidden"
                style={{ border: `1px solid ${era.saber}`, boxShadow: `0 0 40px ${era.glow}` }}
              >
                <iframe
                  width="100%"
                  height="100%"
                  src={`https://www.youtube.com/embed/${era.trailer}?autoplay=1&rel=0&modestbranding=1`}
                  title={`${era.name} — Trailer`}
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="w-full h-full"
                />
              </div>
              <p className="text-center text-[10px] font-cond tracking-[0.3em] uppercase text-white/30 mt-4">
                Trailer oficial © Lucasfilm / Disney — uso editorial, fan project
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
