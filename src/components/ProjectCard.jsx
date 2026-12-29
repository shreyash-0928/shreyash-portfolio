import { motion } from 'framer-motion'
import { ArrowUpRight, Github } from 'lucide-react'
import { fadeUp } from './SectionHeading'
export default function ProjectCard({ project, index }) {
  const num = String(index + 1).padStart(2, '0')
  return (
    <motion.article variants={fadeUp} custom={index % 2} initial="hidden" whileInView="show" viewport={{ once: true, margin: '-60px' }}
      className={`group overflow-hidden rounded-[2rem] ${project.bg} p-4 shadow-card transition-transform duration-300 hover:-translate-y-2 sm:p-5 ${index % 2 ? 'lg:translate-y-10 lg:hover:translate-y-8' : ''}`}>
      <a href={project.liveUrl} target="_blank" rel="noreferrer" data-cursor="VIEW"
        aria-label={`Open live preview of ${project.title}`} className="block overflow-hidden rounded-[1.4rem]">
        <img src={project.image} alt={`${project.title} — ${project.category} preview`} loading="lazy"
          className="aspect-[8/5] w-full object-cover transition-transform duration-500 group-hover:scale-105"
          onError={(e) => { e.currentTarget.src = '/assets/projects/screeneclipse.svg' }} />
      </a>
      <div className="px-2 pb-2 pt-5">
        <div className="flex items-baseline justify-between gap-3">
          <h3 className="font-display text-2xl font-semibold">{project.title}</h3>
          <span className="font-serif text-xl italic text-muted">{num}</span>
        </div>
        <p className="mt-1 text-xs font-semibold uppercase tracking-[0.18em] text-muted">{project.category}</p>
        <p className="mt-3 leading-relaxed text-ink/80">{project.description}</p>
        <ul className="mt-4 flex flex-wrap gap-2" aria-label="Technologies">
          {project.technologies.map((t) => (
            <li key={t} className="rounded-full bg-white/70 px-3 py-1 text-xs font-medium">{t}</li>
          ))}
        </ul>
        <div className="mt-5 flex flex-wrap gap-3">
          <a href={project.liveUrl} target="_blank" rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-linen">
            Live Preview <ArrowUpRight size={16} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
          <a href={project.githubUrl} target="_blank" rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full bg-white/70 px-5 py-2.5 text-sm font-semibold">
            <Github size={16} /> Source Code
          </a>
        </div>
      </div>
    </motion.article>
  )
}
