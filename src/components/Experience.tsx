import { motion, useReducedMotion } from 'framer-motion'
import { experience } from '../data/experience'
import { Section } from './SectionHead'

export function Experience() {
  const reduce = useReducedMotion()
  return (
    <Section id="experience" title="Experience" intro="This is where I have gained my experience. Thank you for trusting me and giving me the opportunity.">
      <ol className="timeline">
        {experience.map((e) => (
          <motion.li key={e.organization} className="tl-item" initial={reduce ? false : { opacity: 0, x: -10 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: '-60px' }}>
            <h3>{e.organization}</h3>
            <p className="tl-role">{e.designation}</p>
            {e.period && <p className="tl-period">{e.period}</p>}
            <p>{e.description}</p>
            <ul className="chips small">{e.tech.map((t) => <li key={t}>{t}</li>)}</ul>
          </motion.li>
        ))}
      </ol>
    </Section>
  )
}
