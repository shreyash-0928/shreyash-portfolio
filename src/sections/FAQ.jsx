import SectionHeading from '../components/SectionHeading'
import FAQAccordion from '../components/FAQAccordion'
import { faqs } from '../data/faqs'
export default function FAQ() {
  return (
    <section className="bg-parchment py-24 sm:py-32" aria-label="Frequently asked questions">
      <div className="mx-auto max-w-4xl px-5 sm:px-8">
        <SectionHeading eyebrow="FAQ" title="Frequently Asked" accent="Questions." align="center" />
        <FAQAccordion items={faqs} />
      </div>
    </section>
  )
}
