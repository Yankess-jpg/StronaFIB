import SectionHeader from '../ui/SectionHeader'
import { media } from '../../data/siteContent'

export default function Media() {
  return (
    <section id="media" className="border-b border-white/10 px-4 py-16 md:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeader eyebrow="Gallery" title="Media" subtitle="Cinematic podgląd operacji, treningów i aktywności frakcyjnych." />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {media.map((caption) => (
            <figure key={caption} className="group overflow-hidden rounded-xl border border-white/15 bg-ink/60">
              <div className="h-48 bg-[linear-gradient(135deg,#0f172a,#111827,#1e293b)] transition duration-500 group-hover:scale-110" />
              <figcaption className="border-t border-white/10 p-3 text-xs uppercase tracking-[0.2em] text-slate-300">{caption}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
