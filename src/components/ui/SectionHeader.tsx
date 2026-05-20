type SectionHeaderProps = {
  eyebrow: string
  title: string
  subtitle: string
}

export default function SectionHeader({ eyebrow, title, subtitle }: SectionHeaderProps) {
  return (
    <div className="mb-8 max-w-3xl">
      <p className="mb-3 text-xs font-semibold uppercase tracking-[0.4em] text-neon/80">{eyebrow}</p>
      <h2 className="text-3xl font-black uppercase tracking-[0.2em] text-white md:text-4xl">{title}</h2>
      <p className="mt-3 text-sm text-slate-300 md:text-base">{subtitle}</p>
    </div>
  )
}
