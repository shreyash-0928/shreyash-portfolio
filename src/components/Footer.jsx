import { Github, Linkedin, Mail } from 'lucide-react'
import { personal } from '../data/personal'
const nav = [['Home', '#home'], ['Services', '#services'], ['Projects', '#work'], ['About', '#about'], ['Contact', '#contact']]
export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-powder">
      <div aria-hidden="true" className="absolute -right-24 -top-24 h-64 w-64 animate-blob bg-petal/70" />
      <div aria-hidden="true" className="absolute -bottom-28 -left-20 h-64 w-64 animate-blob bg-lightcyan/70" />
      <div className="relative mx-auto grid max-w-7xl gap-10 px-5 py-16 sm:px-8 md:grid-cols-3">
        <div>
          <p className="font-display text-3xl font-bold">SHREYASH<span className="text-powderblue">.</span></p>
          <p className="mt-3 max-w-xs leading-relaxed text-ink/75">Designed and developed with creativity and code by {personal.name}.</p>
          <p className="mt-3 text-sm text-muted">Based in {personal.location} · Working Worldwide</p>
        </div>
        <nav aria-label="Footer">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-muted">Explore</p>
          <ul className="space-y-2.5">
            {nav.map(([label, href]) => <li key={href}><a href={href} className="font-medium hover:underline">{label}</a></li>)}
          </ul>
        </nav>
        <div>
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-muted">Connect</p>
          <div className="flex gap-3">
            {[
              { href: personal.linkedin, label: 'LinkedIn', Icon: Linkedin },
              { href: personal.github, label: 'GitHub', Icon: Github },
              { href: `mailto:${personal.email}`, label: 'Email', Icon: Mail },
            ].map(({ href, label, Icon }) => (
              <a key={label} href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noreferrer" aria-label={label}
                className="flex h-12 w-12 items-center justify-center rounded-full bg-white/70 shadow-card transition hover:-translate-y-1 hover:bg-white">
                <Icon size={20} />
              </a>
            ))}
          </div>
          <a href={`mailto:${personal.email}`} className="mt-5 block break-all font-medium hover:underline">{personal.email}</a>
        </div>
      </div>
      <div className="relative border-t border-ink/10 py-6 text-center text-sm text-muted">
        © 2026 {personal.name}. All rights reserved.
      </div>
    </footer>
  )
}
