import { Github, Linkedin, Mail } from 'lucide-react'
import { mailto, profile } from '../data/profile'
import { DownloadResume } from './ResumeButtons'

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-inner">
        <p>&copy; {new Date().getFullYear()} Rida Zahara N</p>
        <div className="footer-links">
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer"><Linkedin size={16} aria-hidden /> LinkedIn</a>
          <a href={profile.github} target="_blank" rel="noopener noreferrer"><Github size={16} aria-hidden /> GitHub</a>
          <a href={mailto.general}><Mail size={16} aria-hidden /> Email</a>
          <DownloadResume className="btn btn-line btn-sm" />
        </div>
      </div>
    </footer>
  )
}
