const text = 'THOUGHTFUL DESIGN · CLEAN CODE · RESPONSIVE EXPERIENCES · CREATIVE DEVELOPMENT · '
export default function Marquee() {
  return (
    <div className="marquee-wrap overflow-hidden bg-ink py-4 text-linen" aria-label="Thoughtful design, clean code, responsive experiences, creative development">
      <div className="animate-marquee flex w-max whitespace-nowrap font-display text-sm font-semibold tracking-[0.25em]">
        <span aria-hidden="true">{text.repeat(3)}</span>
        <span aria-hidden="true">{text.repeat(3)}</span>
      </div>
    </div>
  )
}
