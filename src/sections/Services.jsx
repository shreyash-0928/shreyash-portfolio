import SectionHeading from '../components/SectionHeading'
import ServiceCard from '../components/ServiceCard'
import { services } from '../data/services'
export default function Services({ onSelectService }) {
  return (
    <section id="services" className="relative bg-linen py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading eyebrow="Services" title="What I Can Build" accent="For You."
          subtitle="Helping businesses and entrepreneurs transform their ideas into meaningful digital experiences." />
        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {services.map((s, i) => <ServiceCard key={s.id} service={s} index={i} onSelect={onSelectService} />)}
        </div>
      </div>
    </section>
  )
}
