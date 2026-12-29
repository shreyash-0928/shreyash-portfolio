import { motion } from 'framer-motion'
import { Quote } from 'lucide-react'
import SectionHeading, { fadeUp } from '../components/SectionHeading'
import { testimonials } from '../data/testimonials'
export default function Testimonials() {
  const visible = testimonials.filter((t) => t.visible !== false)
  return (
    <section className="bg-linen py-24 sm:py-32" aria-label="Testimonials">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading eyebrow="Testimonials" title="Kind Words &" accent="Collaborations." align="center" />
        {visible.length === 0 ? (
          <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }}
            className="relative mx-auto max-w-2xl overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-blush via-powder to-azure p-10 text-center shadow-card sm:p-14">
            <Quote size={40} className="mx-auto text-powderblue" aria-hidden="true" />
            <p className="mt-5 font-serif text-2xl italic leading-relaxed sm:text-3xl">
              Every great collaboration starts with trust. Client feedback will appear here as projects are completed.
            </p>
            <a href="#contact" className="mt-8 inline-block rounded-full bg-ink px-7 py-3.5 text-sm font-semibold text-linen">
              Be the first to collaborate
            </a>
          </motion.div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {visible.map((t, i) => (
              <motion.figure key={i} variants={fadeUp} custom={i % 3} initial="hidden" whileInView="show"
                viewport={{ once: true }} className="rounded-[2rem] bg-parchment p-7 shadow-card">
                <Quote size={28} className="text-powderblue" aria-hidden="true" />
                <blockquote className="mt-4 leading-relaxed text-ink/85">“{t.feedback}”</blockquote>
                <figcaption className="mt-5">
                  <p className="font-display font-semibold">{t.name}</p>
                  <p className="text-sm text-muted">{t.role}{t.project ? ` · ${t.project}` : ''}</p>
                </figcaption>
              </motion.figure>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
