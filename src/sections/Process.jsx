import { motion } from 'framer-motion'
import SectionHeading, { fadeUp } from '../components/SectionHeading'
const steps = [
  { title: 'Discovery & Planning', text: 'Understand requirements, goals, audience and expectations.', bg: 'bg-blush' },
  { title: 'Design & Direction', text: 'Plan website structure and visual direction.', bg: 'bg-lightcyan' },
  { title: 'Development', text: 'Transform approved designs into functional websites.', bg: 'bg-alice' },
  { title: 'Testing & Refinement', text: 'Test responsiveness, functionality and quality.', bg: 'bg-powder' },
  { title: 'Launch & Handover', text: 'Deploy the website and deliver the agreed project files.', bg: 'bg-petal' },
]
export default function Process() {
  return (
    <section className="grain relative overflow-hidden bg-azure/60 py-24 sm:py-32" aria-label="My work process">
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading eyebrow="Process" title="From First Conversation" accent="to Final Launch." />
        <ol className="relative grid gap-6 md:grid-cols-3 xl:grid-cols-5">
          <motion.span aria-hidden="true" initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }}
            viewport={{ once: true }} transition={{ duration: 1.4, ease: 'easeOut' }}
            className="absolute left-0 right-0 top-8 hidden h-[3px] origin-left rounded bg-gradient-to-r from-petal via-powderblue to-lightcyan xl:block" />
          {steps.map((s, i) => (
            <motion.li key={s.title} variants={fadeUp} custom={i} initial="hidden" whileInView="show"
              viewport={{ once: true, margin: '-60px' }} className={`relative rounded-[2rem] ${s.bg} p-7 shadow-card`}>
              <span className="font-serif text-4xl italic">{String(i + 1).padStart(2, '0')}</span>
              <h3 className="mt-4 font-display text-xl font-semibold">{s.title}</h3>
              <p className="mt-2 leading-relaxed text-ink/80">{s.text}</p>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  )
}
