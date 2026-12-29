import { motion } from 'framer-motion'
import { ArrowRight, Check } from 'lucide-react'
import { fadeUp } from './SectionHeading'
export default function ServiceCard({ service, index, onSelect }) {
  const Icon = service.icon
  return (
    <motion.article variants={fadeUp} custom={index} initial="hidden" whileInView="show" viewport={{ once: true, margin: '-60px' }}
      whileHover={{ y: -8, rotate: index % 2 ? 0.6 : -0.6 }}
      className={`flex flex-col rounded-[2rem] ${service.bg} p-7 shadow-card`}>
      <span className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/70">
        <Icon size={26} aria-hidden="true" />
      </span>
      <h3 className="font-display text-2xl font-semibold">{service.title}</h3>
      <p className="mt-3 flex-1 leading-relaxed text-ink/80">{service.description}</p>
      <ul className="mt-5 space-y-2">
        {service.includes.map((i) => (
          <li key={i} className="flex items-center gap-2 text-sm font-medium"><Check size={16} aria-hidden="true" />{i}</li>
        ))}
      </ul>
      <button onClick={() => onSelect(service.formValue)}
        className="mt-7 inline-flex items-center gap-2 self-start rounded-full bg-white/80 px-5 py-2.5 text-sm font-semibold transition-colors hover:bg-white">
        Discuss This Service <ArrowRight size={16} />
      </button>
    </motion.article>
  )
}
