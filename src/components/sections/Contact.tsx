import SectionHeader from '../ui/SectionHeader'
import { PUBLIC_CONFIG } from '../../config/publicConfig'

export default function Contact() {
  return (
    <section id="kontakt" className="px-4 py-16 md:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeader eyebrow="Public Contact" title="Kontakt" subtitle="Kanały wsparcia, godziny rekrutacyjne i media społecznościowe FIB." />
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          <a href={PUBLIC_CONFIG.discordUrl} target="_blank" rel="noreferrer" className="rounded-xl border border-white/15 bg-white/5 p-5 text-sm text-slate-300 hover:border-neon/40">
            <p className="text-xs uppercase tracking-[0.2em] text-neon/80">Discord</p>
            Oficjalny serwer wsparcia i komunikacji.
          </a>
          <article className="rounded-xl border border-white/15 bg-white/5 p-5 text-sm text-slate-300">
            <p className="text-xs uppercase tracking-[0.2em] text-neon/80">Support</p>
            Ticketi i zapytania: codziennie 18:00–22:00.
          </article>
          <article className="rounded-xl border border-white/15 bg-white/5 p-5 text-sm text-slate-300">
            <p className="text-xs uppercase tracking-[0.2em] text-neon/80">Rekrutacja</p>
            Sesje rozmów i academy: wtorek / czwartek.
          </article>
          <div className="rounded-xl border border-white/15 bg-white/5 p-5 text-sm text-slate-300">
            <p className="text-xs uppercase tracking-[0.2em] text-neon/80">Social</p>
            <div className="mt-2 flex flex-col gap-1">
              <a href={PUBLIC_CONFIG.socials.x} target="_blank" rel="noreferrer" className="hover:text-neon">X / Updates</a>
              <a href={PUBLIC_CONFIG.socials.youtube} target="_blank" rel="noreferrer" className="hover:text-neon">YouTube / Media</a>
              <a href={PUBLIC_CONFIG.socials.tiktok} target="_blank" rel="noreferrer" className="hover:text-neon">TikTok / Shorts</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
