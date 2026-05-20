import SectionHeader from '../ui/SectionHeader'
import { wanted } from '../../data/siteContent'

const statusStyles: Record<string, string> = {
  ACTIVE: 'text-red-300 border-red-300/70 bg-red-300/10',
  CAPTURED: 'text-emerald-300 border-emerald-300/70 bg-emerald-300/10',
  DECEASED: 'text-orange-200 border-orange-200/70 bg-orange-200/10',
}

export default function MostWanted() {
  return (
    <section id="most-wanted" className="border-b border-white/10 px-4 py-16 md:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeader eyebrow="Federal Files" title="Most Wanted" subtitle="Publiczna tablica poszukiwanych. Dane mają charakter informacyjny RP." />
        <div className="grid gap-4 md:grid-cols-3">
          {wanted.map((person) => (
            <article key={person.caseId} className="relative overflow-hidden rounded-xl border border-white/20 bg-[#131313] p-5">
              <div className="absolute inset-0 opacity-20 [background:repeating-linear-gradient(to_bottom,transparent_0,transparent_2px,rgba(255,255,255,0.25)_3px)]" />
              <p className="relative text-xs uppercase tracking-[0.3em] text-slate-400">Case {person.caseId}</p>
              <p className="relative mt-3 text-xl font-black uppercase tracking-[0.15em] text-white">{person.alias}</p>
              <div className={`relative mt-4 inline-flex rounded-sm border px-3 py-1 text-xs font-bold uppercase tracking-[0.2em] ${statusStyles[person.status]}`}>
                {person.status}
              </div>
              <div className="relative mt-5 h-40 rounded-md border border-white/10 bg-[linear-gradient(135deg,#1f2937,#111827)]" />
              <div className="relative mt-4 inline-flex -rotate-6 border-2 border-red-400 px-3 py-1 text-xs font-black uppercase tracking-[0.2em] text-red-300">
                Classified
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
