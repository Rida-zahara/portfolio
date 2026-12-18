import { achievements } from '../data/achievements'
import { Section } from './SectionHead'

export function Achievements() {
  return (
    <Section id="achievements" title="Achievements" intro="Competitions, conferences and exhibitions.">
      <ul className="ach-list">
        {achievements.map((a) => (
          <li key={a.title} className="ach">
            <div className="ach-recog">{a.recognition}</div>
            <div>
              <h3>{a.title}</h3>
              <p className="ach-meta">{[a.organization, a.date].filter(Boolean).join(', ')}</p>
              <p>{a.description}</p>
              {a.images && (
                <div className="ach-imgs">
                  {a.images.map((src) => <img key={src} src={src} alt={`${a.title}`} loading="lazy" />)}
                </div>
              )}
            </div>
          </li>
        ))}
      </ul>
    </Section>
  )
}
