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

  const bgY = useTransform(scrollYProgress, [0, 1], ['-12%', '12%'])
  const indexY = useTransform(scrollYProgress, [0, 1], ['30%', '-30%'])
  const posterY = useTransform(scrollYProgress, [0, 1], ['14%', '-14%'])
  const glowOpacity = useTransform(scrollYProgress, [0, 0.5, 1], [0, 0.65, 0])

  return (
    <section
      id={era.id}
      ref={ref}
      className="relative py-28 sm:py-36 overflow-hidden"
      style={{ ['--saber' as string]: era.saber }}
    >
      {/* Nebula parallax background */}
      <motion.div style={{ y: bgY }} className="absolute inset-[-12%] pointer-events-none" aria-hidden="true">
        <img src={`/nebulae/${era.id}.jpg`} alt="" className="w-full h-full object-cover" />
      </motion.div>
      {/* Darkening + saber-tinted overlays */}
      <div className="absolute inset-0 pointer-events-none" style={{ background: 'rgba(3,5,10,0.82)' }} />
      <motion.div
        style={{ opacity: glowOpacity, background: `radial-gradient(circle at ${align === 'left' ? '22%' : '78%'} 38%, ${era.glow}, transparent 60%)` }}
        className="absolute inset-0 pointer-events-none"
      />
      <div className="absolute inset-0 pointer-events-none" style={{ background: 'linear-gradient(to bottom, #03050a, transparent 18%, transparent 82%, #03050a)' }} />

      {/* Giant ghost numeral */}
      <motion.span
        style={{ y: indexY, color: era.saber }}
        className="pointer-events-none select-none absolute top-1/2 -translate-y-1/2 font-display font-black opacity-[0.07]"
        aria-hidden="true"
      >
        <span
          className={align === 'left' ? 'block text-right pr-[4vw]' : 'block text-left pl-[4vw]'}
          style={{ fontSize: 'clamp(12rem, 36vw, 38rem)', lineHeight: 0.8 }}
        >
          {era.index}
        </span>
      </motion.span>

      <div className="relative z-10 max-w-6xl mx-auto px-6 sm:px-10">
        {/* Intro: poster + heading */}
        <div className={`flex flex-col lg:flex-row items-center gap-10 lg:gap-16 ${align === 'right' ? 'lg:flex-row-reverse' : ''}`}>
          <motion.figure style={{ y: posterY }} className="shrink-0 w-[230px] sm:w-[270px] float-slow">
            <div className="relative overflow-hidden rounded-md" style={{ border: `1px solid ${era.saber}`, boxShadow: `0 0 30px ${era.glow}` }}>
              <img src={`/posters/${era.id}.jpg`} alt={`Pôster oficial — ${era.subtitle}`} loading="lazy" className="w-full h-full object-cover" />
            </div>
            <figcaption className="mt-2 text-[9px] font-cond tracking-[0.2em] uppercase text-white/25 text-center">
              Pôster oficial © Lucasfilm / Disney
            </figcaption>
          </motion.figure>

          <div className="max-w-2xl">
            <motion.p
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              className="flex items-center gap-3 text-[11px] font-cond tracking-[0.35em] uppercase mb-4"
              style={{ color: era.saber }}
            >
              <span className="w-7 h-px" style={{ background: era.saber }} />
              Capítulo {era.index} · {era.period}
            </motion.p>

            <motion.h2
              initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.05 }}
              className="font-display font-black text-white leading-none mb-3"
              style={{ fontSize: 'clamp(2.4rem, 7vw, 5rem)' }}
            >
              {era.name}
            </motion.h2>

            <motion.p
              initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.15 }}
              className="saber-text font-cond text-lg tracking-[0.2em] uppercase mb-2"
            >
              {era.subtitle}
            </motion.p>

            <motion.p
              initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.2 }}
              className="text-[11px] font-cond tracking-[0.3em] uppercase text-white/30 mb-6"
            >
              Sistema · {era.planet}
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.25 }}
              className="text-white/80 text-xl sm:text-2xl font-cond font-light leading-snug mb-8"
            >
              {era.tagline}
            </motion.p>

            <motion.button
              initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.3 }}
              onClick={() => setTrailerOpen(true)}
              className="inline-flex items-center gap-3 px-7 py-3.5 rounded-sm font-cond text-sm tracking-[0.2em] uppercase text-white transition-transform hover:scale-105"
              style={{ border: `1px solid ${era.saber}`, boxShadow: `0 0 20px ${era.glow}` }}
            >
              <FaPlay style={{ color: era.saber, fontSize: '0.7rem' }} />
              Assistir Trailer
            </motion.button>
          </div>
        </div>

        {/* Lore */}
        <div className="mt-20 max-w-3xl mx-auto space-y-5">
          {era.lore.map((p, i) => (
            <motion.p
              key={i}
              initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}
              className="text-white/65 leading-relaxed text-base sm:text-lg font-cond"
            >
              {p}
            </motion.p>
          ))}
        </div>

        {/* Timeline + quote */}
        <div className="mt-20 grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* Events */}
          <motion.div
            initial={{ opacity: 0, x: -24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
          >
            <p className="text-[11px] font-cond tracking-[0.35em] uppercase mb-6" style={{ color: era.saber }}>
              Linha do tempo
            </p>
            <ul className="space-y-5">
              {era.events.map((ev, i) => (
                <li key={i} className="flex gap-4">
                  <div className="flex flex-col items-center pt-1">
                    <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ background: era.saber, boxShadow: `0 0 10px ${era.saber}` }} />
                    {i < era.events.length - 1 && <span className="w-px flex-1 mt-1" style={{ background: 'rgba(255,255,255,0.1)' }} />}
                  </div>
                  <div className="pb-1">
                    <p className="font-display text-sm font-bold" style={{ color: era.saber }}>{ev.year}</p>
                    <p className="text-white/60 font-cond text-sm sm:text-base leading-relaxed">{ev.text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Quote */}
          <motion.blockquote
            initial={{ opacity: 0, x: 24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
            className="relative rounded-lg border border-white/5 p-8 sm:p-10"
            style={{ background: 'rgba(255,255,255,0.02)' }}
          >
            <span className="absolute top-4 left-5 font-display text-6xl select-none" style={{ color: era.saber, opacity: 0.18 }}>“</span>
            <p className="relative text-xl sm:text-2xl font-cond font-light italic text-white/80 leading-relaxed mb-5">
              {era.quote.text}
            </p>
            <cite className="text-xs font-cond tracking-[0.3em] uppercase not-italic" style={{ color: era.saber }}>
              — {era.quote.author}
            </cite>
          </motion.blockquote>
        </div>

        <SaberDivider color={era.saber} />

        {/* Characters */}
        <motion.p
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
          className="text-center text-[11px] font-cond tracking-[0.35em] uppercase mb-10" style={{ color: era.saber }}
        >
          Figuras-chave da era
        </motion.p>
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
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-[200] flex items-center justify-center p-4 sm:p-10"
            style={{ background: 'rgba(0,0,0,0.93)' }}
            onClick={() => setTrailerOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.92, opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full max-w-4xl"
              onClick={e => e.stopPropagation()}
            >
              <button
                onClick={() => setTrailerOpen(false)}
                className="absolute -top-10 right-0 text-white/50 hover:text-white transition-colors flex items-center gap-2 text-xs font-cond tracking-widest uppercase"
              >
                Fechar <FaTimes />
              </button>
              <div className="aspect-video rounded overflow-hidden" style={{ border: `1px solid ${era.saber}`, boxShadow: `0 0 40px ${era.glow}` }}>
                <iframe
                  width="100%" height="100%"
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
