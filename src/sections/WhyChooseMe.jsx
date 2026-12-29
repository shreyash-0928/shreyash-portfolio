import { motion } from 'framer-motion'
import { Gem, MonitorSmartphone, MessagesSquare, ScanEye, CalendarCheck2, TrendingUp } from 'lucide-react'
import SectionHeading, { fadeUp } from '../components/SectionHeading'
const items = [
  { Icon: Gem, title: 'Quality-Focused Development', bg: 'bg-blush', text: 'Clean, maintainable code and polished interfaces — built properly, not rushed.' },
  { Icon: MonitorSmartphone, title: 'Responsive By Design', bg: 'bg-lightcyan', text: 'Every layout is designed to look and work beautifully on mobile, tablet and desktop.' },
  { Icon: MessagesSquare, title: 'Clear Communication', bg: 'bg-alice', text: 'Honest updates, quick responses and no confusing jargon — you always know where things stand.' },
  { Icon: ScanEye, title: 'Attention to Detail', bg: 'bg-powder', text: 'Spacing, typography, states and micro-interactions get the care they deserve.' },
  { Icon: CalendarCheck2, title: 'Reliable Delivery', bg: 'bg-azure', text: 'Agreed scope, realistic timelines, and delivery you can plan around.' },
  { Icon: TrendingUp, title: 'Continuous Improvement', bg: 'bg-petal', text: 'I keep learning modern tools and techniques, and bring that growth to every project.' },
]
export default function WhyChooseMe() {
  return (
    <section className="bg-linen py-24 sm:py-32" aria-label="Why work with me">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading eyebrow="Why me" title="Why Work" accent="With Me?"
          subtitle="Great websites are built through a combination of thoughtful design, clean code and clear communication." />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map(({ Icon, title, bg, text }, i) => (
            <motion.article key={title} variants={fadeUp} custom={i % 3} initial="hidden" whileInView="show"
              viewport={{ once: true, margin: '-60px' }} whileHover={{ y: -6 }}
              className={`rounded-[2rem] ${bg} p-7 shadow-card`}>
              <span className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-white/70"><Icon size={24} aria-hidden="true" /></span>
              <h3 className="font-display text-xl font-semibold">{title}</h3>
              <p className="mt-2 leading-relaxed text-ink/80">{text}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
