import Reveal from '../ui/Reveal'
import SectionHeader from '../ui/SectionHeader'
import { departments } from '../../data/siteContent'

export default function Departments() {
  return (
    <section id="wydzialy" className="border-b border-white/10 px-4 py-16 md:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeader eyebrow="Struktura" title="Wydziały" subtitle="Wyspecjalizowane jednostki operacyjne wspierające działania FIB." />
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {departments.map((department, index) => (
            <Reveal key={department.name} delay={index * 0.06} className="group rounded-xl border border-white/15 bg-white/5 p-5 transition hover:-translate-y-1 hover:border-neon/50 hover:bg-neon/5">
              <h3 className="text-sm font-bold uppercase tracking-[0.2em] text-white">{department.name}</h3>
              <p className="mt-2 text-sm text-slate-300">{department.description}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
