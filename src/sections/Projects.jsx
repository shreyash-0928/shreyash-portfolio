import { ArrowUpRight } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'
import ProjectCard from '../components/ProjectCard'
import Button from '../components/Button'
import { projects } from '../data/projects'
import { personal } from '../data/personal'
export default function Projects() {
  const visible = projects.filter((p) => p.visible)
  return (
    <section id="work" className="grain relative overflow-hidden bg-parchment py-24 sm:py-32">
      <div aria-hidden="true" className="absolute -right-32 top-20 h-80 w-80 animate-blob bg-petal/50" />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading eyebrow="Portfolio" title="Selected" accent="Work."
          subtitle="A collection of projects where creativity meets thoughtful development." />
        <div className="grid gap-8 md:grid-cols-2 lg:pb-12">
          {visible.map((p, i) => <ProjectCard key={p.id} project={p} index={i} />)}
        </div>
        <div className="mt-14 text-center">
          <Button href={personal.github} target="_blank" rel="noreferrer" variant="blue">
            View All Projects on GitHub <ArrowUpRight size={18} />
          </Button>
        </div>
      </div>
    </section>
  )
}
