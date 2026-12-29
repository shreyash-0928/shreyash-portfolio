import SectionHeading from '../components/SectionHeading'
import TechCard from '../components/TechCard'
import { techCategories } from '../data/technologies'
export default function TechStack() {
  return (
    <section className="bg-linen py-24 sm:py-32" aria-label="Tech stack">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading eyebrow="Tech stack" title="Tools I Use to Bring" accent="Ideas to Life." />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {techCategories.map((c, i) => <TechCard key={c.title} category={c} index={i % 3} />)}
        </div>
      </div>
    </section>
  )
}
