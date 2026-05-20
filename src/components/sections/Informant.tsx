import { motion } from 'framer-motion'
import { PUBLIC_CONFIG } from '../../config/publicConfig'
import SectionHeader from '../ui/SectionHeader'

const lines = ['INIT CHANNEL', 'VERIFY ROUTING', 'ENCRYPT PAYLOAD', 'SEND ANONYMOUS TIP']

export default function Informant() {
  return (
    <section id="informator" className="border-b border-white/10 px-4 py-16 md:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeader eyebrow="Secure Intake" title="Informator" subtitle="Anonimowe zgłoszenia są analizowane przez zespół wywiadowczy. Nie podawaj danych wrażliwych niezwiązanych ze sprawą." />
        <div className="rounded-2xl border border-neon/30 bg-ink/70 p-6 shadow-glow">
          <div className="mb-5 flex items-center justify-between text-xs uppercase tracking-[0.2em] text-neon/80">
            <span>terminal://informant</span>
            <span className="text-red-300">decrypting...</span>
          </div>
          <div className="space-y-2 font-mono text-sm text-slate-300">
            {lines.map((line, index) => (
              <motion.p
                key={line}
                initial={{ opacity: 0.2 }}
                animate={{ opacity: [0.2, 1, 0.4, 1] }}
                transition={{ duration: 1.4, delay: index * 0.25, repeat: Number.POSITIVE_INFINITY, repeatDelay: 2.5 }}
              >
                {'>'} {line}
              </motion.p>
            ))}
          </div>
          <a href={PUBLIC_CONFIG.informantFormUrl} target="_blank" rel="noreferrer" className="mt-6 inline-flex rounded-md border border-neon/50 bg-neon/10 px-6 py-3 text-xs font-semibold uppercase tracking-[0.25em] text-neon transition hover:bg-neon/20">
            Przekaż anonimowe zgłoszenie
          </a>
        </div>
      </div>
    </section>
  )
}
