import { motion } from 'framer-motion'
import { navItems } from '../../data/siteContent'

export default function Navbar() {
  return (
    <motion.header
      className="sticky top-0 z-40 border-b border-white/10 bg-slateDeep/70 backdrop-blur-xl"
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.45 }}
    >
      <nav className="mx-auto flex w-full max-w-7xl items-center justify-between gap-4 px-4 py-4 md:px-8">
        <a href="#home" className="text-sm font-black uppercase tracking-[0.35em] text-white">
          FIB
        </a>
        <ul className="hidden flex-wrap items-center justify-end gap-4 text-xs uppercase tracking-[0.2em] text-slate-300 xl:flex">
          {navItems.map((item) => (
            <li key={item.id}>
              <a className="transition hover:text-neon" href={`#${item.id}`}>
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </motion.header>
  )
}
