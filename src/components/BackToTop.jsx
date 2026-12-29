import { useEffect, useState } from 'react'
import { ArrowUp } from 'lucide-react'
import Magnetic from './Magnetic'
export default function BackToTop() {
  const [show, setShow] = useState(false)
  useEffect(() => {
    const fn = () => setShow(window.scrollY > 600)
    window.addEventListener('scroll', fn, { passive: true }); fn()
    return () => window.removeEventListener('scroll', fn)
  }, [])
  if (!show) return null
  return (
    <div className="fixed bottom-6 right-6 z-[70]">
      <Magnetic strength={0.3}>
        <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label="Back to top"
          className="flex h-12 w-12 items-center justify-center rounded-full bg-ink text-linen shadow-soft">
          <ArrowUp size={20} />
        </button>
      </Magnetic>
    </div>
  )
}
