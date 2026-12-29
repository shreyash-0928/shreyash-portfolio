import Magnetic from './Magnetic'
export default function Button({ href, children, variant = 'dark', magnetic = true, ...props }) {
  const styles = {
    dark: 'bg-ink text-linen hover:bg-[#4a4a4a]',
    light: 'bg-white/70 text-ink border border-ink/15 hover:bg-white',
    blue: 'bg-palesky text-ink hover:bg-powderblue',
  }
  const el = (
    <a href={href} {...props}
      className={`inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold shadow-card transition-colors ${styles[variant]}`}>
      {children}
    </a>
  )
  return magnetic ? <Magnetic strength={0.25}>{el}</Magnetic> : el
}
