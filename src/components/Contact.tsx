import { useState, type FormEvent } from 'react'
import { Mail, Phone, Link2, Loader2 } from 'lucide-react'
import { site } from '../content'
import { Heading, Reveal, Section } from './ui'

type S = 'idle' | 'sending' | 'ok' | 'error'
const field = 'w-full rounded-xl border border-line bg-ink/60 px-4 py-3 text-fg placeholder:text-mute/60 focus:border-brand focus:outline-none'

export default function Contact() {
  const [s, setS] = useState<S>('idle')
  const [msg, setMsg] = useState('')
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    if (!site.formEndpoint) { setS('error'); setMsg(`This form is not connected yet. Please email us at ${site.email}.`); return }
    setS('sending')
    try {
      const r = await fetch(site.formEndpoint, { method: 'POST', headers: { Accept: 'application/json' }, body: new FormData(form) })
      if (!r.ok) throw new Error()
      setS('ok'); form.reset()
    } catch { setS('error'); setMsg(`We could not send your message. Please try again, or email ${site.email}.`) }
  }
  return (
    <Section id="contact">
      <div className="absolute inset-x-0 top-0 -z-0 h-px bg-gradient-to-r from-transparent via-brand/60 to-transparent" aria-hidden />
      <Heading title="Have a Complex Challenge? Let's Engineer the Solution.">
        Whether you're modernizing a banking platform, building a healthcare application, transforming government services, or exploring AI-powered solutions, our team is ready to collaborate.
      </Heading>
      <div className="mt-14 grid gap-10 lg:grid-cols-[1.4fr_1fr]">
        <Reveal>
          <form onSubmit={submit} className="card space-y-5 p-6 sm:p-9" noValidate={false}>
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="block text-sm">Full name<input required name="name" autoComplete="name" className={`${field} mt-2`} /></label>
              <label className="block text-sm">Work email<input required type="email" name="email" autoComplete="email" className={`${field} mt-2`} /></label>
              <label className="block text-sm">Company / Organization<input name="company" autoComplete="organization" className={`${field} mt-2`} /></label>
              <label className="block text-sm">Industry
                <select required name="industry" defaultValue="" className={`${field} mt-2`}><option value="" disabled>Select an industry</option><option>Banking</option><option>Healthcare</option><option>Government</option><option>Other</option></select></label>
            </div>
            <label className="block text-sm">Project requirements<textarea required name="message" rows={5} className={`${field} mt-2 resize-y`} /></label>
            <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
            <button disabled={s === 'sending'} className="btn-primary inline-flex min-h-12 items-center gap-2 rounded-full px-8 font-medium transition-transform hover:scale-[1.03] disabled:opacity-60">
              {s === 'sending' && <Loader2 className="h-4 w-4 animate-spin" />}Start a Conversation</button>
            <p role="status" aria-live="polite" className={`text-sm ${s === 'ok' ? 'text-cyan' : 'text-red-300'}`}>
              {s === 'ok' ? 'Thank you. Your message has been sent and we will reply by email.' : s === 'error' ? msg : ''}</p>
          </form>
        </Reveal>
        <Reveal delay={.1} className="space-y-4">
          {[[Mail, 'Business email', site.email, `mailto:${site.email}`], [Phone, 'Phone', site.phone, `tel:${site.phone}`], [Link2, 'LinkedIn', site.linkedin, site.linkedin]].map(([I, l, v, h]) => {
            const Ic = I as typeof Mail
            return <a key={l as string} href={h as string} className="card flex items-center gap-4 p-5"><Ic className="h-5 w-5 text-cyan" aria-hidden /><span><span className="block text-sm text-mute">{l as string}</span>{v as string}</span></a>
          })}
        </Reveal>
      </div>
    </Section>
  )
}
