import { useMagnetic } from '../hooks/useMagnetic'
// Usage: <Magnetic strength={0.25}><button>…</button></Magnetic>
export default function Magnetic({ children, strength = 0.3, className = 'inline-block' }) {
  const ref = useMagnetic(strength)
  return <span ref={ref} className={`${className} will-change-transform`}>{children}</span>
}
