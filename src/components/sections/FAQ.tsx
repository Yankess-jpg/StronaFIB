import SectionHeader from '../ui/SectionHeader'
import { faq } from '../../data/siteContent'

export default function FAQ() {
  return (
    <section id="faq" className="border-b border-white/10 px-4 py-16 md:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeader eyebrow="Knowledge Base" title="FAQ" subtitle="Najczęstsze pytania dotyczące rekrutacji, informatora i funkcjonowania frakcji." />
        <div className="space-y-3">
          {faq.map((item) => (
            <details key={item.q} className="rounded-xl border border-white/15 bg-white/5 p-5 open:border-neon/40">
              <summary className="cursor-pointer list-none text-sm font-semibold uppercase tracking-[0.2em] text-white">
                [{item.category}] {item.q}
              </summary>
              <p className="mt-3 text-sm text-slate-300">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
