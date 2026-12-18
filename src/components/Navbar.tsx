import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { DownloadResume } from './ResumeButtons'
import { useActiveSection } from '../hooks/useActiveSection'

export const sections = [
  ['home', 'Home'], ['about', 'About'], ['experience', 'Experience'], ['skills', 'Skills'],
  ['projects', 'Projects'], ['achievements', 'Achievements'], ['certifications', 'Certifications'],
  ['gallery', 'Gallery'], ['education', 'Education'], ['contact', 'Contact'],
] as const

const ids = sections.map((s) => s[0])

export function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const active = useActiveSection(ids as unknown as string[])

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', esc)
    return () => { window.removeEventListener('keydown', esc); document.body.style.overflow = '' }
  }, [open])

  return (
    <header className={`nav ${scrolled ? 'nav-solid' : ''}`}>
      <div className="wrap nav-inner">
        <a href="#home" className="brand" aria-label="Rida Zahara N, home">RZ</a>
        <nav aria-label="Primary" className="nav-links">
          {sections.slice(1, 9).map(([id, label]) => (
            <a key={id} href={`#${id}`} aria-current={active === id ? 'true' : undefined}>{label}</a>
          ))}
        </nav>
        <div className="nav-actions">
          <a href="#contact" className="nav-contact" aria-current={active === 'contact' ? 'true' : undefined}>Contact</a>
          <span className="nav-resume"><DownloadResume className="btn btn-gold btn-sm" /></span>
          <button className="icon-btn menu-btn" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(!open)}>
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>
      {open && (
        <div className="mobile-menu" role="dialog" aria-label="Menu">
          {sections.map(([id, label]) => (
            <a key={id} href={`#${id}`} onClick={() => setOpen(false)} aria-current={active === id ? 'true' : undefined}>{label}</a>
          ))}
          <div className="mobile-cta"><DownloadResume /></div>
        </div>
      )}
    </header>
  )
}
