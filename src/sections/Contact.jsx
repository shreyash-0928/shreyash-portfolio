import { motion } from 'framer-motion'
import { Github, Linkedin, Mail, MessageCircle } from 'lucide-react'
import SectionHeading, { fadeUp } from '../components/SectionHeading'
import ContactForm from '../components/ContactForm'
import { personal } from '../data/personal'
export default function Contact({ preselectedService }) {
  const channels = [
    { href: `mailto:${personal.email}`, label: 'Email me', value: personal.email, Icon: Mail, bg: 'bg-blush' },
    { href: personal.linkedin, label: 'LinkedIn', value: 'Connect professionally', Icon: Linkedin, bg: 'bg-alice' },
    { href: personal.github, label: 'GitHub', value: 'See my code & projects', Icon: Github, bg: 'bg-lightcyan' },
    // WhatsApp appears automatically once a number is added in src/data/personal.js
    ...(personal.whatsapp ? [{ href: `https://wa.me/${personal.whatsapp}`, label: 'WhatsApp', value: 'Chat with me', Icon: MessageCircle, bg: 'bg-azure' }] : []),
  ]
  return (
    <section id="contact" className="relative overflow-hidden bg-linen py-24 sm:py-32">
      <div aria-hidden="true" className="absolute -right-28 top-16 h-80 w-80 animate-blob bg-petal/60" />
      <div aria-hidden="true" className="absolute -left-28 bottom-10 h-72 w-72 animate-blob bg-lightcyan/60" />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading eyebrow="Contact" title="Have a Project" accent="in Mind?"
          subtitle="Let's turn your idea into something real. Tell me about your project, and let's explore how we can make it happen." />
        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} className="space-y-4">
            {channels.map(({ href, label, value, Icon, bg }) => (
              <a key={label} href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noreferrer"
                className={`flex items-center gap-4 rounded-[1.75rem] ${bg} p-6 shadow-card transition hover:-translate-y-1`}>
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/75"><Icon size={22} aria-hidden="true" /></span>
                <span className="min-w-0">
                  <span className="block font-display font-semibold">{label}</span>
                  <span className="block truncate text-sm text-ink/70">{value}</span>
                </span>
              </a>
            ))}
            <p className="rounded-[1.75rem] bg-parchment p-6 leading-relaxed text-ink/80 shadow-card">
              <span className="font-serif text-xl italic">Prefer email?</span><br />
              Write to me anytime — I read every enquiry personally.
            </p>
          </motion.div>
          <motion.div variants={fadeUp} custom={1} initial="hidden" whileInView="show" viewport={{ once: true }}
            className="rounded-[2.5rem] bg-gradient-to-br from-petal/70 via-blush to-powder p-6 shadow-soft sm:p-10">
            <ContactForm preselectedService={preselectedService} />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
