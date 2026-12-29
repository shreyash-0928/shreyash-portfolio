import { useEffect, useRef, useState } from 'react'
import { isFinePointer } from '../hooks/useReducedMotion'
// Desktop-only decorative cursor ring. Native cursor stays visible;
// this never intercepts clicks (pointer-events: none).
export default function CustomCursor() {
  const ref = useRef(null)
  const [label, setLabel] = useState('')
  const [enabled, setEnabled] = useState(false)
  useEffect(() => {
    if (!isFinePointer() || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    setEnabled(true)
    let x = -100, y = -100, cx = -100, cy = -100, raf
    const loop = () => {
      cx += (x - cx) * 0.16; cy += (y - cy) * 0.16
      if (ref.current) ref.current.style.transform = `translate(${cx}px,${cy}px) translate(-50%,-50%)`
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)
    const move = (e) => {
      x = e.clientX; y = e.clientY
      const t = e.target.closest('a,button,[data-cursor]')
      setLabel(t?.dataset?.cursor || (t ? '•' : ''))
    }
    window.addEventListener('pointermove', move)
    return () => { window.removeEventListener('pointermove', move); cancelAnimationFrame(raf) }
  }, [])
  if (!enabled) return null
  const big = label && label !== '•'
  return (
    <div ref={ref} aria-hidden="true"
      className={`pointer-events-none fixed left-0 top-0 z-[90] flex items-center justify-center rounded-full border border-ink/40 bg-petal/30 backdrop-blur-[1px] transition-[width,height] duration-200 ${big ? 'h-16 w-16' : label ? 'h-10 w-10' : 'h-6 w-6'}`}>
      {big && <span className="text-[10px] font-semibold tracking-widest">{label}</span>}
    </div>
  )
}
