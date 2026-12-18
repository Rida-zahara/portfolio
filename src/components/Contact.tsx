import { useState, type FormEvent } from 'react'
import { Copy, Check, Github, Linkedin, Mail, MapPin } from 'lucide-react'
import { mailto, profile } from '../data/profile'
import { DownloadResume } from './ResumeButtons'

async function copyText(text: string) {
  try { await navigator.clipboard.writeText(text); return true } catch {
    try {
      const ta = document.createElement('textarea')
      ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0'
      document.body.appendChild(ta); ta.select()
      const ok = document.execCommand('copy'); document.body.removeChild(ta); return ok
    } catch { return false }
  }
}

export function CopyEmail() {
  const [state, setState] = useState<'idle' | 'ok' | 'fail'>('idle')
  return (
    <button className="btn btn-line" onClick={async () => { setState((await copyText(profile.email)) ? 'ok' : 'fail'); setTimeout(() => setState('idle'), 2500) }}>
      {state === 'ok' ? <Check size={16} aria-hidden /> : <Copy size={16} aria-hidden />}
      {state === 'ok' ? 'Email copied' : state === 'fail' ? 'Copy failed, select the address instead' : 'Copy Email'}
      <span className="sr-only" role="status">{state === 'ok' ? 'Email address copied to clipboard' : ''}</span>
    </button>
  )
}

export function Contact() {
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [sent, setSent] = useState(false)

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const f = new FormData(e.currentTarget)
    const v = (k: string) => String(f.get(k) || '').trim()
    const errs: Record<string, string> = {}
    if (!v('name')) errs.name = 'Enter your name.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v('email'))) errs.email = 'Enter a valid email address.'
    if (!v('subject')) errs.subject = 'Enter a subject.'
    if (v('message').length < 10) errs.message = 'Write at least a short message (10 characters).'
    setErrors(errs)
    if (Object.keys(errs).length) return
    const body = `${v('message')}\n\n—\n${v('name')}\n${v('email')}`
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(v('subject'))}&body=${encodeURIComponent(body)}`
    setSent(true)
  }

  return (
    <section id="contact" className="section contact" aria-labelledby="contact-title">
      <div className="wrap contact-grid">
        <div>
          <h2 id="contact-title">Let&rsquo;s Build Something Meaningful.</h2>
          <p className="lead">Whether you&rsquo;re a recruiter, hiring manager, founder, or someone interested in collaborating, I&rsquo;d love to hear from you.</p>
          <ul className="contact-list">
            <li><Mail size={18} aria-hidden /><a href={mailto.general}>{profile.email}</a></li>
            <li><Linkedin size={18} aria-hidden /><a href={profile.linkedin} target="_blank" rel="noopener noreferrer">Connect on LinkedIn</a></li>
            <li><Github size={18} aria-hidden /><a href={profile.github} target="_blank" rel="noopener noreferrer">github.com/Rida-zahara</a></li>
            <li><MapPin size={18} aria-hidden /><span>{profile.location}</span></li>
          </ul>
          <div className="btn-row">
            <a className="btn btn-gold" href={mailto.opportunity}>Contact Me for Opportunities</a>
            <CopyEmail />
            <DownloadResume className="btn btn-line" />
          </div>
        </div>
        <form onSubmit={submit} noValidate aria-label="Email me">
          {([['name', 'Full name', 'text'], ['email', 'Email address', 'email'], ['subject', 'Subject', 'text']] as const).map(([k, label, type]) => (
            <label key={k}>{label}
              <input name={k} type={type} autoComplete={k === 'name' ? 'name' : k === 'email' ? 'email' : 'off'} aria-invalid={!!errors[k]} aria-describedby={errors[k] ? `e-${k}` : undefined} />
              {errors[k] && <span className="err" id={`e-${k}`}>{errors[k]}</span>}
            </label>
          ))}
          <label>Message
            <textarea name="message" rows={5} aria-invalid={!!errors.message} aria-describedby={errors.message ? 'e-message' : undefined} />
            {errors.message && <span className="err" id="e-message">{errors.message}</span>}
          </label>
          <button className="btn btn-gold" type="submit">Open in my email app</button>
          <p className="note" role="status">
            {sent
              ? 'Your email app should now open with the message filled in. Press send there to deliver it. If nothing opened, write to ridazahara777@gmail.com directly.'
              : 'This opens your email app with the message ready to send. Nothing is sent from this page.'}
          </p>
        </form>
      </div>
    </section>
  )
}
