import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Plus } from 'lucide-react'
export default function FAQAccordion({ items }) {
  const [open, setOpen] = useState(0)
  return (
    <div className="space-y-3">
      {items.map((item, i) => {
        const isOpen = open === i
        return (
          <div key={item.q} className={`rounded-3xl shadow-card transition-colors ${isOpen ? 'bg-blush' : 'bg-parchment'}`}>
            <button onClick={() => setOpen(isOpen ? -1 : i)} aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left">
              <span className="font-display text-base font-semibold sm:text-lg">{item.q}</span>
              <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/80 transition-transform duration-300 ${isOpen ? 'rotate-45' : ''}`}>
                <Plus size={18} aria-hidden="true" />
              </span>
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3 }} className="overflow-hidden">
                  <p className="px-6 pb-6 leading-relaxed text-ink/80">{item.a}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )
      })}
    </div>
  )
}
