import { motion } from 'framer-motion'

interface Props {
  color: string
}

/** A lightsaber blade that "ignites" from the hilt as it scrolls into view. */
export default function SaberDivider({ color }: Props) {
  return (
    <div
      className="relative flex items-center justify-center py-10"
      style={{ ['--saber' as string]: color }}
    >
      {/* Hilt */}
      <div className="relative z-10 w-10 h-3 rounded-sm bg-gradient-to-b from-zinc-400 to-zinc-700 shadow-lg" />
      {/* Blade */}
      <motion.div
        initial={{ scaleX: 0, opacity: 0 }}
        whileInView={{ scaleX: 1, opacity: 1 }}
        viewport={{ once: true, amount: 0.8 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="saber-blade saber-hum h-[3px] origin-left"
        style={{ width: 'min(46vw, 520px)' }}
      />
    </div>
  )
}
