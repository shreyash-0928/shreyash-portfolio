import { motion } from 'framer-motion'
import { ArrowUpRight, Mail } from 'lucide-react'
import Button from '../components/Button'
import { fadeUp } from '../components/SectionHeading'
import { personal } from '../data/personal'
export default function FinalCTA() {
  return (
    <section className="grain relative overflow-hidden bg-gradient-to-br from-petal via-powder to-lightcyan py-28 text-center sm:py-36" aria-label="Start a project">
      <div aria-hidden="true" className="absolute -left-24 -top-24 h-72 w-72 animate-blob bg-blush/80" />
      <div aria-hidden="true" className="absolute -bottom-28 -right-20 h-80 w-80 animate-blob bg-palesky/80" />
      <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }}
        className="relative mx-auto max-w-3xl px-5">
        <h2 className="font-display text-[clamp(2.4rem,6vw,4.5rem)] font-bold leading-[1.05] tracking-tight">
          Let's Build Something <em className="font-serif font-medium italic">Amazing.</em>
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-ink/80">
          Every great project starts with a conversation. Have an idea? Let's bring it to life.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <Button href="#contact">Start a Project <ArrowUpRight size={18} /></Button>
          <Button href={`mailto:${personal.email}`} variant="light"><Mail size={18} /> Send Me an Email</Button>
        </div>
      </motion.div>
    </section>
  )
}
