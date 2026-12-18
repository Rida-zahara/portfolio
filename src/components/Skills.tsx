import { useState } from 'react'
import { professionalSkills, technicalSkills } from '../data/skills'
import { Section } from './SectionHead'

export function Skills() {
  const [open, setOpen] = useState(technicalSkills[0].title)
  const current = technicalSkills.find((s) => s.title === open)!
  return (
    <Section id="skills" title="Skills" intro="Technical tools on one side, working habits on the other.">
      <div className="skills">
        <div role="tablist" aria-label="Skill categories" className="skill-tabs">
          {technicalSkills.map((s) => (
            <button key={s.title} role="tab" id={`tab-${s.title}`} aria-selected={open === s.title} aria-controls="skill-panel" onClick={() => setOpen(s.title)}>
              {s.title}
            </button>
          ))}
        </div>
        <div role="tabpanel" id="skill-panel" aria-labelledby={`tab-${open}`} className="skill-panel">
          <ul className="chips big">{current.items.map((i) => <li key={i}>{i}</li>)}</ul>
        </div>
        <h3 className="sub">Professional strengths</h3>
        <p className="strengths">{professionalSkills.map((s, i) => (<span key={s}>{s}{i < professionalSkills.length - 1 ? ', ' : '.'}</span>))}</p>
      </div>
    </Section>
  )
}
