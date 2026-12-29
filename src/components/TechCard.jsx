import { motion } from 'framer-motion'
import { fadeUp } from './SectionHeading'
// Simple text badges keep this dependency-light and always legible.
export default function TechCard({ category, index }) {
  return (
    <motion.article variants={fadeUp} custom={index} initial="hidden" whileInView="show" viewport={{ once: true, margin: '-60px' }}
      whileHover={{ y: -6 }} className={`rounded-[2rem] ${category.bg} p-7 shadow-card`}>
      <h3 className="font-display text-xl font-semibold">{category.title}</h3>
      {category.exploring && <p className="mt-1 text-sm text-muted">Learning in progress — not yet offered as a service.</p>}
      <ul className="mt-5 flex flex-wrap gap-2">
        {category.items.map((item) => (
          <li key={item} className="rounded-full bg-white/75 px-4 py-2 text-sm font-semibold shadow-sm transition-transform hover:-translate-y-0.5">{item}</li>
        ))}
      </ul>
    </motion.article>
  )
}
