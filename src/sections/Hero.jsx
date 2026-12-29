import { motion } from 'framer-motion'
import { ArrowDown, ArrowUpRight, MapPin } from 'lucide-react'
import Button from '../components/Button'
import { personal } from '../data/personal'

const words = ['Building', 'Digital', 'Experiences']
const tags = [
  { label: 'React.js', cls: 'left-0 top-10 bg-blush', r: '-6deg' },
  { label: 'Tailwind CSS', cls: 'right-0 top-24 bg-lightcyan', r: '5deg' },
  { label: 'JavaScript', cls: 'bottom-16 left-2 bg-alice', r: '4deg' },
  { label: 'Redux Toolkit', cls: 'bottom-6 right-4 bg-powder', r: '-4deg' },
]
export default function Hero() {
  return (
    <section id="home" className="grain relative overflow-hidden bg-gradient-to-b from-powder via-linen to-linen pt-32 sm:pt-40">
      <div aria-hidden="true" className="absolute -left-32 top-24 h-96 w-96 animate-blob bg-gradient-to-br from-petal to-blush opacity-80" />
      <div aria-hidden="true" className="absolute -right-28 top-64 h-80 w-80 animate-blob bg-gradient-to-br from-lightcyan to-palesky opacity-70" />
      <div aria-hidden="true" className="absolute bottom-0 left-1/3 h-56 w-56 animate-blob bg-azure/80" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 pb-20 sm:px-8 lg:grid-cols-[1.15fr_0.85fr]">
        <div>
          <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}
            className="inline-flex items-center gap-2 rounded-full bg-white/70 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] shadow-card">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-70" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
            </span>
            Available for freelance projects
          </motion.p>
          <h1 className="mt-6 font-display text-[clamp(2.6rem,7vw,5.2rem)] font-bold leading-[1.02] tracking-tight">
            {words.map((w, i) => (
              <span key={w} className="block overflow-hidden">
                <motion.span className="block" initial={{ y: '110%' }} animate={{ y: 0 }}
                  transition={{ delay: 0.25 + i * 0.12, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}>{w}</motion.span>
              </span>
            ))}
            <span className="block overflow-hidden">
              <motion.span className="block font-serif font-medium italic" initial={{ y: '110%' }} animate={{ y: 0 }}
                transition={{ delay: 0.61, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}>That Matter.</motion.span>
            </span>
          </h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8 }}
            className="mt-6 max-w-xl text-lg leading-relaxed text-ink/80">
            Hey, I'm {personal.name} — a {personal.title} helping startups, businesses and entrepreneurs
            build modern, responsive and engaging digital experiences.
          </motion.p>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.95 }}
            className="mt-3 font-serif text-xl italic text-muted">
            From ideas to interactive experiences.
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.05 }}
            className="mt-9 flex flex-wrap gap-4">
            <Button href="#contact">Let's Work Together <ArrowUpRight size={18} /></Button>
            <Button href="#work" variant="light">Explore My Work <ArrowDown size={18} /></Button>
          </motion.div>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2 }}
            className="mt-10 flex items-center gap-2 text-sm font-medium text-muted">
            <MapPin size={16} /> Based in {personal.location} · Working Worldwide
          </motion.p>
        </div>
        <motion.div initial={{ opacity: 0, scale: 0.94, y: 30 }} animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8, ease: [0.22, 1, 0.36, 1] }} className="relative mx-auto w-full max-w-md">
          <div aria-hidden="true" className="absolute -inset-4 animate-blob bg-gradient-to-br from-petal via-blush to-lightcyan" />
          <img src={personal.profileImage} alt={`Portrait of ${personal.name}`}
            className="relative aspect-[4/5] w-full rounded-t-[10rem] rounded-b-[2.5rem] object-cover shadow-soft" />
          {tags.map((t, i) => (
            <span key={t.label} style={{ '--r': t.r, animationDelay: `${i * 0.6}s` }}
              className={`animate-floaty absolute ${t.cls} rounded-full px-4 py-2 text-sm font-semibold shadow-card`}>{t.label}</span>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
