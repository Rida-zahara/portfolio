import { motion } from 'framer-motion'
import { Github, Linkedin, Mail } from 'lucide-react'
import portrait from '../assets/images/portrait.jpg'
import { mailto, profile } from '../data/profile'
import { useTyping } from '../hooks/useTyping'
import { DownloadResume } from './ResumeButtons'

export function Hero() {
  const role = useTyping(profile.roles)
  return (
    <section id="home" className="hero" aria-label="Introduction">
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <motion.p className="hero-status" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}>
            <span className="dot" aria-hidden /> {profile.status}
          </motion.p>
          <motion.h1 initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <span className="hero-name">Rida Zahara N</span>
            <span className="hero-line">{profile.headline}</span>
          </motion.h1>
          <p className="hero-role" aria-live="off">
            <span className="sr-only">{profile.roles.join(', ')}</span>
            <span aria-hidden>{role}<i className="caret" /></span>
          </p>
          <p className="hero-summary">{profile.summary}</p>
          <div className="btn-row">
            <a className="btn btn-gold" href="#projects">Explore My Projects</a>
            <DownloadResume className="btn btn-line" />
            <a className="btn btn-line" href="#contact">Let&rsquo;s Connect</a>
          </div>
          <ul className="social" aria-label="Social links">
            <li><a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><Linkedin size={20} /></a></li>
            <li><a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub"><Github size={20} /></a></li>
            <li><a href={mailto.general} aria-label="Email Rida"><Mail size={20} /></a></li>
          </ul>
        </div>
        <motion.figure className="hero-portrait" initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.9, delay: 0.1 }}>
          <div className="frame-offset" aria-hidden />
          <img src={portrait} alt="Portrait of Rida Zahara N in a grey blazer and black headscarf" width={683} height={911} fetchPriority="high" />
          <figcaption>Aluva, Kerala</figcaption>
        </motion.figure>
      </div>
    </section>
  )
}
