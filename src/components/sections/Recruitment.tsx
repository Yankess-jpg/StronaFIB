import SectionHeader from '../ui/SectionHeader'
import { PUBLIC_CONFIG } from '../../config/publicConfig'

export default function Recruitment() {
  return (
    <section id="rekrutacja" className="border-b border-white/10 px-4 py-16 md:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeader eyebrow="Nabór" title="Rekrutacja" subtitle="Wymagania, etapy i przewodnik kandydata do Academy. Aplikacja odbywa się wyłącznie przez publiczny formularz Google." />
        <div className="grid gap-4 lg:grid-cols-3">
          {[
            'Wymagania: aktywność RP, kultura, komunikacja głosowa, dyspozycyjność.',
            'Etapy: zgłoszenie → analiza → rozmowa → akademia → wdrożenie operacyjne.',
            'FAQ: przebieg rekrutacji i wymagania publikowane cyklicznie na Discordzie.',
          ].map((line) => (
            <article key={line} className="rounded-xl border border-white/15 bg-white/5 p-5 text-sm text-slate-300">
              {line}
            </article>
          ))}
        </div>
        <a href={PUBLIC_CONFIG.recruitmentFormUrl} target="_blank" rel="noreferrer" className="mt-8 inline-flex rounded-md border border-neon/50 bg-neon/15 px-8 py-4 text-sm font-bold uppercase tracking-[0.2em] text-neon hover:bg-neon/25">
          Przejdź do formularza rekrutacji
        </a>
      </div>
    </section>
  )
}
