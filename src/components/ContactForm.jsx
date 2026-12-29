import { useEffect, useState } from 'react'
import { CheckCircle2, Loader2, Mail, Send } from 'lucide-react'
import { personal } from '../data/personal'
import { budgetOptions, serviceOptions, timelineOptions } from '../data/services'

const inputCls = 'w-full rounded-2xl border border-ink/10 bg-white/80 px-4 py-3 text-sm outline-none transition focus:border-powderblue focus:bg-white focus:ring-4 focus:ring-palesky/50'
const labelCls = 'mb-1.5 block text-sm font-semibold'

// Submission behaviour (honest by design):
// • If VITE_FORMSPREE_ENDPOINT is configured, POST there; success only on an ok response.
// • Otherwise, open a prefilled email in the visitor's mail app and say exactly that.
export default function ContactForm({ preselectedService }) {
  const [form, setForm] = useState({ name: '', email: '', company: '', service: '', description: '', budget: '', timeline: '', website: '' })
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | sending | sent | mailto | error
  useEffect(() => { if (preselectedService) setForm((f) => ({ ...f, service: preselectedService })) }, [preselectedService])
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value })

  function validate() {
    const e = {}
    if (!form.name.trim()) e.name = 'Please enter your name.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Please enter a valid email address.'
    if (!form.service) e.service = 'Please choose a service.'
    if (form.description.trim().length < 10) e.description = 'Tell me a little more about your project (at least 10 characters).'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  async function onSubmit(ev) {
    ev.preventDefault()
    if (form.website) return // honeypot: silently drop bots
    if (!validate()) return
    const endpoint = import.meta.env.VITE_FORMSPREE_ENDPOINT
    if (!endpoint) {
      const subject = encodeURIComponent(`Project enquiry: ${form.service} — ${form.name}`)
      const body = encodeURIComponent(
        `Name: ${form.name}\nEmail: ${form.email}\nCompany: ${form.company || '—'}\nService: ${form.service}\nBudget: ${form.budget || '—'}\nTimeline: ${form.timeline || '—'}\n\nProject description:\n${form.description}`)
      window.location.href = `mailto:${personal.email}?subject=${subject}&body=${body}`
      setStatus('mailto')
      return
    }
    setStatus('sending')
    try {
      const res = await fetch(endpoint, {
        method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ ...form, _subject: `Project enquiry: ${form.service} — ${form.name}` }),
      })
      if (!res.ok) throw new Error('send failed')
      setStatus('sent')
      setForm({ name: '', email: '', company: '', service: '', description: '', budget: '', timeline: '', website: '' })
    } catch { setStatus('error') }
  }

  if (status === 'sent') return (
    <div className="flex h-full flex-col items-center justify-center rounded-[2rem] bg-white/60 p-10 text-center" role="status">
      <CheckCircle2 size={48} className="text-powderblue" />
      <h3 className="mt-4 font-display text-2xl font-semibold">Thank you — enquiry sent!</h3>
      <p className="mt-2 text-muted">I will get back to you at your email address soon.</p>
      <button onClick={() => setStatus('idle')} className="mt-6 rounded-full bg-ink px-6 py-3 text-sm font-semibold text-linen">Send another enquiry</button>
    </div>
  )

  return (
    <form onSubmit={onSubmit} noValidate aria-label="Project enquiry form">
      {/* Honeypot spam trap — hidden from humans */}
      <input type="text" name="website" value={form.website} onChange={set('website')} tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="cf-name" className={labelCls}>Full Name *</label>
          <input id="cf-name" className={inputCls} value={form.name} onChange={set('name')} placeholder="Your name" autoComplete="name" />
          {errors.name && <p className="mt-1 text-sm text-red-700" role="alert">{errors.name}</p>}
        </div>
        <div>
          <label htmlFor="cf-email" className={labelCls}>Email Address *</label>
          <input id="cf-email" type="email" className={inputCls} value={form.email} onChange={set('email')} placeholder="you@example.com" autoComplete="email" />
          {errors.email && <p className="mt-1 text-sm text-red-700" role="alert">{errors.email}</p>}
        </div>
        <div>
          <label htmlFor="cf-company" className={labelCls}>Company / Business Name <span className="font-normal text-muted">(optional)</span></label>
          <input id="cf-company" className={inputCls} value={form.company} onChange={set('company')} placeholder="Your company" autoComplete="organization" />
        </div>
        <div>
          <label htmlFor="cf-service" className={labelCls}>Service Required *</label>
          <select id="cf-service" className={inputCls} value={form.service} onChange={set('service')}>
            <option value="">Select a service…</option>
            {serviceOptions.map((s) => <option key={s} value={s}>{s}</option>)}
          </select>
          {errors.service && <p className="mt-1 text-sm text-red-700" role="alert">{errors.service}</p>}
        </div>
        <div>
          <label htmlFor="cf-budget" className={labelCls}>Estimated Budget</label>
          <select id="cf-budget" className={inputCls} value={form.budget} onChange={set('budget')}>
            <option value="">Select a range…</option>
            {budgetOptions.map((b) => <option key={b} value={b}>{b}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor="cf-timeline" className={labelCls}>Expected Timeline</label>
          <select id="cf-timeline" className={inputCls} value={form.timeline} onChange={set('timeline')}>
            <option value="">Select a timeline…</option>
            {timelineOptions.map((t) => <option key={t} value={t}>{t}</option>)}
          </select>
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="cf-desc" className={labelCls}>Project Description *</label>
          <textarea id="cf-desc" rows={5} className={`${inputCls} resize-y`} value={form.description} onChange={set('description')}
            placeholder="Tell me about your project, goals and anything else that matters…" />
          {errors.description && <p className="mt-1 text-sm text-red-700" role="alert">{errors.description}</p>}
        </div>
      </div>
      {status === 'mailto' && (
        <p className="mt-5 flex items-start gap-2 rounded-2xl bg-azure p-4 text-sm" role="status">
          <Mail size={18} className="mt-0.5 shrink-0" />
          Your email app should now be open with this enquiry prefilled — just press send there and it will reach me at {personal.email}.
        </p>
      )}
      {status === 'error' && (
        <p className="mt-5 rounded-2xl bg-blush p-4 text-sm" role="alert">
          Something went wrong sending the form. Please email me directly at{' '}
          <a className="font-semibold underline" href={`mailto:${personal.email}`}>{personal.email}</a>.
        </p>
      )}
      <button type="submit" disabled={status === 'sending'}
        className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-ink px-8 py-4 font-semibold text-linen shadow-soft transition hover:bg-[#4a4a4a] disabled:opacity-60 sm:w-auto">
        {status === 'sending' ? <><Loader2 size={18} className="animate-spin" /> Sending…</> : <><Send size={18} /> Send Project Enquiry</>}
      </button>
    </form>
  )
}
