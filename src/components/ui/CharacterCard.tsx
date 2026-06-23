import { motion } from 'framer-motion'
import type { Character } from '../../types'

interface Props {
  character: Character
  index: number
}

export default function CharacterCard({ character, index }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="group relative overflow-hidden rounded-lg border border-white/5 p-5 transition-colors duration-300"
      style={{ background: 'rgba(255,255,255,0.02)' }}
    >
      {/* Saber accent bar */}
      <div
        className="absolute left-0 top-0 bottom-0 w-[3px] origin-top scale-y-0 group-hover:scale-y-100 transition-transform duration-500"
        style={{ background: character.saber, boxShadow: `0 0 12px ${character.saber}` }}
      />

      {/* Mini saber */}
      <div className="flex items-center gap-2 mb-4">
        <span className="w-3 h-1.5 rounded-sm bg-zinc-500" />
        <span
          className="h-[2px] flex-1 max-w-[60px] rounded-full"
          style={{ background: character.saber, boxShadow: `0 0 8px ${character.saber}` }}
        />
      </div>

      <h4 className="font-display text-lg font-bold text-white mb-1 tracking-wide">
        {character.name}
      </h4>
      <p
        className="text-[11px] tracking-[0.2em] uppercase mb-3"
        style={{ color: character.saber }}
      >
        {character.role}
      </p>
      <p className="text-sm text-white/50 leading-relaxed font-cond">
        {character.blurb}
      </p>
    </motion.div>
  )
}
