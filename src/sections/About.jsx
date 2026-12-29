import { motion } from 'framer-motion'
import { Download, Github, GraduationCap, Linkedin, MapPin, Globe2 } from 'lucide-react'
import SectionHeading, { fadeUp } from '../components/SectionHeading'
import Button from '../components/Button'
import { personal } from '../data/personal'
const facts = [
  { Icon: MapPin, label: 'Location', value: personal.location },
  { Icon: Globe2, label: 'Work preference', value: personal.workPreference },
  { Icon: GraduationCap, label: 'Education', value: personal.education },
]
export default function About() {
  return (
    <section id="about" className="relative overflow-hidden bg-gradient-to-b from-linen to-blush/50 py-24 sm:py-32">
      <div aria-hidden="true" className="absolute -left-28 bottom-10 h-72 w-72 animate-blob bg-lightcyan/60" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-[0.85fr_1.15fr]">
        <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true, margin: '-80px' }}
          className="relative mx-auto w-full max-w-md">
          <div aria-hidden="true" className="absolute -inset-4 animate-blob bg-gradient-to-br from-lightcyan via-azure to-petal" />
          <img src={personal.profileImage} alt={`Portrait of ${personal.name}`} loading="lazy"
            className="relative aspect-[4/5] w-full rounded-t-[10rem] rounded-b-[2.5rem] object-cover shadow-soft" />
        </motion.div>
        <div>
          <SectionHeading eyebrow="About" title="A Little" accent="About Me." />
          <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }}
            className="-mt-4 space-y-4 text-lg leading-relaxed text-ink/85">
            <p>Hey, I'm {personal.name}. I'm a Frontend Developer from India who enjoys turning ideas into meaningful digital experiences.</p>
            <p>With a background in Computer Science and Engineering, I enjoy combining technology, creativity and problem-solving to build websites and web applications that are both visually engaging and functionally useful.</p>
            <p>My primary focus is React.js and modern frontend development. I work with HTML, CSS, Tailwind CSS, JavaScript and Redux Toolkit to create responsive interfaces and interactive applications.</p>
            <p>I enjoy exploring new technologies, experimenting with UI ideas and finding better ways to solve development challenges. Beyond writing code, I believe in understanding the people and problems behind every project.</p>
            <p className="font-serif text-2xl italic">My goal is simple: create digital experiences that help businesses and people move forward.</p>
          </motion.div>
          <ul className="mt-8 grid gap-4 sm:grid-cols-3">
            {facts.map(({ Icon, label, value }) => (
              <li key={label} className="rounded-3xl bg-white/70 p-5 shadow-card">
                <Icon size={22} aria-hidden="true" />
                <p className="mt-3 text-xs font-semibold uppercase tracking-[0.18em] text-muted">{label}</p>
                <p className="mt-1 font-semibold leading-snug">{value}</p>
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap gap-4">
            <Button href={personal.resumeUrl} download>Download CV <Download size={18} /></Button>
            <Button href={personal.linkedin} target="_blank" rel="noreferrer" variant="light"><Linkedin size={18} /> LinkedIn</Button>
            <Button href={personal.github} target="_blank" rel="noreferrer" variant="light"><Github size={18} /> GitHub</Button>
          </div>
        </div>
      </div>
    </section>
  )
}
