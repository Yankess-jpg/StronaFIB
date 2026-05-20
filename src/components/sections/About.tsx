import Reveal from '../ui/Reveal'
import SectionHeader from '../ui/SectionHeader'
import { timeline } from '../../data/siteContent'

export default function About() {
  return (
    <section id="o-fib" className="border-b border-white/10 px-4 py-16 md:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          eyebrow="Agencja"
          title="O FIB"
          subtitle="Federal Investigation Bureau działa w jurysdykcji federalnej, prowadząc śledztwa, działania operacyjne i ochronę porządku strategicznego."
        />

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {['Misja', 'Historia', 'Jurysdykcja', 'Wartości'].map((item, index) => (
            <Reveal key={item} delay={index * 0.08} className="rounded-xl border border-white/15 bg-white/5 p-5 backdrop-blur-xl">
              <p className="text-xs uppercase tracking-[0.25em] text-neon/80">{item}</p>
              <p className="mt-2 text-sm text-slate-300">Profesjonalne standardy, przejrzyste procedury i odpowiedzialność wobec społeczności serwera.</p>
            </Reveal>
          ))}
        </div>

        <div className="mt-8 grid gap-3 md:grid-cols-2">
          {timeline.map((point, index) => (
            <Reveal key={point.year} delay={index * 0.06} className="rounded-xl border border-white/15 bg-ink/40 p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-neon/90">{point.year}</p>
              <p className="mt-2 text-sm text-slate-300">{point.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
