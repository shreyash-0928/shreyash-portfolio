import { useEffect, useRef } from 'react'
import { isFinePointer } from './useReducedMotion'
// Magnetic pull: element eases toward the cursor, springs back on leave.
// Disabled on touch devices and for reduced-motion users.
export function useMagnetic(strength = 0.3) {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (!el || !isFinePointer()) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let raf = 0, tx = 0, ty = 0, cx = 0, cy = 0
    const loop = () => {
      cx += (tx - cx) * 0.18; cy += (ty - cy) * 0.18
      el.style.transform = `translate(${cx.toFixed(2)}px, ${cy.toFixed(2)}px)`
      if (Math.abs(tx - cx) > 0.1 || Math.abs(ty - cy) > 0.1) raf = requestAnimationFrame(loop)
    }
    const move = (e) => {
      const r = el.getBoundingClientRect()
      tx = (e.clientX - (r.left + r.width / 2)) * strength
      ty = (e.clientY - (r.top + r.height / 2)) * strength
      cancelAnimationFrame(raf); raf = requestAnimationFrame(loop)
    }
    const leave = () => { tx = 0; ty = 0; cancelAnimationFrame(raf); raf = requestAnimationFrame(loop) }
    el.addEventListener('pointermove', move)
    el.addEventListener('pointerleave', leave)
    return () => { el.removeEventListener('pointermove', move); el.removeEventListener('pointerleave', leave); cancelAnimationFrame(raf) }
  }, [strength])
  return ref
}
