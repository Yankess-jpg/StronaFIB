import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { PUBLIC_CONFIG } from '../../config/publicConfig'
import { tickerMessages } from '../../data/siteContent'

export default function Home() {
  const [agentsOnline, setAgentsOnline] = useState(27)

  useEffect(() => {
    const id = window.setInterval(() => {
      setAgentsOnline((value) => (value >= 39 ? 27 : value + 1))
    }, 3000)

    return () => window.clearInterval(id)
  }, [])

  return (
    <section id="home" className="relative overflow-hidden border-b border-white/10 px-4 pb-16 pt-20 md:px-8 md:pt-28">
      <div className="mx-auto grid w-full max-w-7xl gap-10 lg:grid-cols-[1.3fr_1fr]">
        <div>
          <p className="mb-4 text-xs uppercase tracking-[0.5em] text-neon/90">Federal Investigation Bureau</p>
          <h1 className="text-4xl font-black uppercase leading-tight tracking-[0.2em] text-white md:text-6xl">
            Integrity • Intelligence • Control
          </h1>
          <p className="mt-6 max-w-2xl text-slate-300 md:text-lg">
            Publiczny portal federalnej jednostki FiveM RP. Operacje, komunikaty i rekrutacja dostępne w jednym,
            cinematic systemie informacyjnym.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a className="rounded-md border border-neon/50 bg-neon/10 px-6 py-3 text-sm font-semibold uppercase tracking-[0.2em] text-neon transition hover:bg-neon/20" href={PUBLIC_CONFIG.recruitmentFormUrl} target="_blank" rel="noreferrer">Dołącz do FIB</a>
            <a className="rounded-md border border-white/30 bg-white/5 px-6 py-3 text-sm font-semibold uppercase tracking-[0.2em] text-white transition hover:border-neon/50" href={PUBLIC_CONFIG.informantFormUrl} target="_blank" rel="noreferrer">Zostań Informatorem</a>
          </div>
        </div>

        <motion.div
          className="space-y-4 rounded-2xl border border-white/15 bg-white/5 p-6 backdrop-blur-xl"
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <p className="text-xs uppercase tracking-[0.35em] text-neon/80">Public Dashboard</p>
          <div className="rounded-xl border border-white/15 bg-ink/50 p-4">
            <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Server Status</p>
            <p className="mt-2 text-xl font-bold uppercase tracking-[0.15em] text-emerald-300">Operational</p>
          </div>
          <div className="rounded-xl border border-white/15 bg-ink/50 p-4">
            <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Agents Online</p>
            <p className="mt-2 text-3xl font-black tracking-[0.15em] text-white">{agentsOnline}</p>
          </div>
          <a href={PUBLIC_CONFIG.discordUrl} target="_blank" rel="noreferrer" className="block rounded-xl border border-neon/40 bg-neon/10 p-4 text-center text-xs font-semibold uppercase tracking-[0.2em] text-neon hover:bg-neon/20">
            Oficjalna komunikacja Discord
          </a>
        </motion.div>
      </div>

      <div className="mt-10 overflow-hidden border-y border-white/10 bg-ink/60 py-3">
        <motion.div
          className="flex min-w-max gap-8 text-xs uppercase tracking-[0.3em] text-slate-300"
          animate={{ x: ['0%', '-50%'] }}
          transition={{ duration: 18, repeat: Number.POSITIVE_INFINITY, ease: 'linear' }}
        >
          {[...tickerMessages, ...tickerMessages].map((message, index) => (
            <span key={`${message}-${index}`}>{message}</span>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
