import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import Magnetic from './Magnetic'
import { useActiveSection } from '../hooks/useActiveSection'

const links = [
  { id: 'home', label: 'Home' }, { id: 'services', label: 'Services' },
  { id: 'work', label: 'Work' }, { id: 'about', label: 'About' }, { id: 'contact', label: 'Contact' },
]
export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const active = useActiveSection(links.map((l) => l.id))
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', fn, { passive: true }); fn()
    return () => window.removeEventListener('scroll', fn)
  }, [])
  return (
    <header className={`fixed inset-x-0 top-0 z-[60] transition-all duration-300 ${scrolled ? 'bg-linen/85 shadow-card backdrop-blur-md' : 'bg-transparent'}`}>
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8" aria-label="Main">
        <a href="#home" className="font-display text-xl font-bold tracking-tight">SHREYASH<span className="text-powderblue">.</span></a>
        <ul className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <li key={l.id}>
              <Magnetic strength={0.2}>
                <a href={`#${l.id}`} aria-current={active === l.id ? 'true' : undefined}
                  className={`relative px-1 py-2 text-sm font-medium transition-colors ${active === l.id ? 'text-ink' : 'text-muted hover:text-ink'}`}>
                  {l.label}
                  <span className={`absolute -bottom-0.5 left-0 h-[2px] rounded bg-powderblue transition-all duration-300 ${active === l.id ? 'w-full' : 'w-0'}`} />
                </a>
              </Magnetic>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-3">
          <Magnetic strength={0.3}>
            <a href="#contact" className="hidden items-center gap-1 rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-linen shadow-card sm:inline-flex">
              Hire Me <ArrowUpRight size={16} />
            </a>
          </Magnetic>
          <button className="flex h-11 w-11 items-center justify-center rounded-full bg-white/70 md:hidden"
            aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(!open)}>
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>
      <AnimatePresence>
        {open && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden bg-linen/95 backdrop-blur-md md:hidden">
            <ul className="space-y-1 px-5 pb-6 pt-2">
              {links.map((l, i) => (
                <motion.li key={l.id} initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.05 }}>
                  <a href={`#${l.id}`} onClick={() => setOpen(false)}
                    className="block rounded-2xl px-4 py-3 font-display text-2xl font-semibold hover:bg-blush">{l.label}</a>
                </motion.li>
              ))}
              <li><a href="#contact" onClick={() => setOpen(false)} className="mt-3 block rounded-full bg-ink px-4 py-3.5 text-center font-semibold text-linen">Hire Me ↗</a></li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
