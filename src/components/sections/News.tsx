import SectionHeader from '../ui/SectionHeader'
import { news } from '../../data/siteContent'

export default function News() {
  return (
    <section id="aktualnosci" className="border-b border-white/10 px-4 py-16 md:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeader eyebrow="Live Feed" title="Aktualności" subtitle="Publiczne komunikaty, operacje i wydarzenia frakcyjne." />
        <div className="grid gap-4 md:grid-cols-3">
          {news.map((entry) => (
            <article key={entry.title} className="rounded-xl border border-white/15 bg-white/5 p-5">
              <p className="text-xs uppercase tracking-[0.25em] text-neon/80">{entry.tag}</p>
              <h3 className="mt-2 text-lg font-bold uppercase tracking-[0.12em] text-white">{entry.title}</h3>
              <p className="mt-1 text-xs uppercase tracking-[0.2em] text-slate-400">{entry.date}</p>
              <p className="mt-3 text-sm text-slate-300">{entry.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
