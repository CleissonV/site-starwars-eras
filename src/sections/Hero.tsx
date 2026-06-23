import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const titleY = useTransform(scrollYProgress, [0, 1], ['0%', '40%'])
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0])

  return (
    <section
      id="home"
      ref={ref}
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden text-center px-6"
    >
      {/* "A long time ago..." */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.4, delay: 0.3 }}
        className="relative z-10 font-cond text-sm sm:text-base tracking-[0.25em] mb-10"
        style={{ color: '#3b82f6' }}
      >
        Há muito tempo, numa galáxia muito, muito distante…
      </motion.p>

      <motion.div style={{ y: titleY, opacity }} className="relative z-10">
        <motion.h1
          initial={{ opacity: 0, scale: 1.3, filter: 'blur(8px)' }}
          animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
          transition={{ duration: 1.6, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="font-display font-black tracking-[0.08em] leading-[0.9]"
          style={{
            fontSize: 'clamp(2.8rem, 11vw, 9rem)',
            color: '#facc15',
            textShadow: '0 0 30px rgba(250,204,21,0.35)',
          }}
        >
          STAR WARS
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, letterSpacing: '0.05em' }}
          animate={{ opacity: 1, letterSpacing: '0.6em' }}
          transition={{ duration: 1.4, delay: 1.2 }}
          className="font-display font-light text-white/80 mt-2"
          style={{ fontSize: 'clamp(1rem, 4vw, 2rem)' }}
        >
          ERAS
        </motion.p>
      </motion.div>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 1.6 }}
        className="relative z-10 mt-12 max-w-xl text-white/45 font-cond text-base sm:text-lg leading-relaxed"
      >
        Uma viagem visual por quatro eras da galáxia — das Guerras Clônicas à
        Orla Exterior. Cada capítulo, a cor de um sabre.
      </motion.p>

      {/* Scroll hint */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-8 left-1/2 z-10 flex flex-col items-center gap-2 text-white/30"
        style={{ transform: 'translateX(-50%)' }}
      >
        <span className="text-[10px] font-cond tracking-[0.3em] uppercase">Inicie a jornada</span>
        <div className="w-px h-10 bg-gradient-to-b from-white/40 to-transparent" />
      </motion.div>

      {/* Vignette */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse at center, transparent 40%, #03050a 100%)' }}
      />
    </section>
  )
}
