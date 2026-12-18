import { MotionConfig } from 'framer-motion'
import { Navbar } from './components/Navbar'
import { Hero } from './components/Hero'
import { About } from './components/About'
import { Experience } from './components/Experience'
import { Skills } from './components/Skills'
import { Projects } from './components/Projects'
import { Achievements } from './components/Achievements'
import { Certifications } from './components/Certifications'
import { Gallery } from './components/Gallery'
import { Education } from './components/Education'
import { Resume } from './components/Resume'
import { Contact } from './components/Contact'
import { Footer } from './components/Footer'

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <a className="skip" href="#about">Skip to content</a>
      <Navbar />
      <main>
        <Hero /><About /><Experience /><Skills /><Projects /><Achievements />
        <Certifications /><Gallery /><Education /><Resume /><Contact />
      </main>
      <Footer />
    </MotionConfig>
  )
}
