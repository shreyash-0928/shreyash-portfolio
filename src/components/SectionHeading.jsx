import { motion } from 'framer-motion'
export const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.6, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] } }),
}
export default function SectionHeading({ eyebrow, title, accent, subtitle, align = 'left' }) {
  return (
    <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true, margin: '-80px' }}
      className={`mb-12 ${align === 'center' ? 'text-center mx-auto' : ''} max-w-3xl`}>
      {eyebrow && <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-muted">{eyebrow}</p>}
      <h2 className="font-display text-[clamp(2rem,5vw,3.4rem)] font-semibold leading-[1.05] tracking-tight">
        {title} {accent && <em className="font-serif italic font-medium">{accent}</em>}
      </h2>
      {subtitle && <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">{subtitle}</p>}
    </motion.div>
  )
}
