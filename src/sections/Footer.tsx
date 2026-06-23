import { motion } from 'framer-motion'
import { credits } from '../constants/data'

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/5 py-16 px-6">
      <div className="max-w-5xl mx-auto text-center">
        <motion.h3
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-display font-bold text-2xl sm:text-3xl text-white mb-3"
        >
          Que a Força esteja com você
        </motion.h3>
        <p className="text-white/40 font-cond mb-10 max-w-xl mx-auto leading-relaxed">
          Um projeto conceitual de front-end explorando animação, parallax e
          scrollytelling. Cada era pintada com a cor do seu sabre.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-4 mb-12">
          {credits.map(({ icon: Icon, label, href }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-white/45 hover:text-white transition-colors text-sm font-cond"
            >
              <Icon size={16} />
              {label}
            </a>
          ))}
        </div>

        {/* Legal / fan disclaimer */}
        <div className="border-t border-white/5 pt-8 space-y-2">
          <p className="text-[11px] font-cond tracking-wide text-white/35 max-w-2xl mx-auto leading-relaxed">
            <strong className="text-white/55">Projeto fan, não-oficial.</strong> STAR WARS e todos os
            personagens, nomes e marcas relacionados são propriedade de
            © Lucasfilm Ltd. / The Walt Disney Company. Trailers exibidos via
            YouTube oficial para fins editoriais. Este site não é afiliado,
            patrocinado ou endossado pela Lucasfilm ou Disney.
          </p>
          <p className="text-[11px] font-cond tracking-[0.2em] uppercase text-white/25 pt-2">
            Desenvolvido por Cleisson Vilela · {new Date().getFullYear()}
          </p>
        </div>
      </div>
    </footer>
  )
}
