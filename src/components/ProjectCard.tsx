import { ExternalLink, Github } from 'lucide-react'
import type { Project } from '../data/projects'

interface Props { project: Project; repoUrl?: string; flip: boolean; matched: boolean }

export function ProjectCard({ project: p, repoUrl, flip, matched }: Props) {
  return (
    <article className={`project ${flip ? 'flip' : ''}`}>
      <div className="project-visual">
        {p.image ? (
          <img src={p.image} alt={`${p.title} screenshot`} loading="lazy" />
        ) : (
          <div className="visual-type" aria-hidden>
            <span>{p.title}</span>
            <small>{p.tech.slice(0, 3).join(' · ')}</small>
          </div>
        )}
      </div>
      <div className="project-body">
        <h3>{p.title}</h3>
        <p className="project-tag">{p.tagline}</p>
        <dl>
          <dt>Problem</dt><dd>{p.problem}</dd>
          <dt>Solution</dt><dd>{p.solution}</dd>
        </dl>
        <ul className="features">{p.features.map((f) => <li key={f}>{f}</li>)}</ul>
        <ul className="chips small">{p.tech.map((t) => <li key={t}>{t}</li>)}</ul>
        {!p.noLink && <div className="btn-row">
          <a className="btn btn-line btn-sm" href={repoUrl ?? 'https://github.com/Rida-zahara'} target="_blank" rel="noopener noreferrer">
            <Github size={15} aria-hidden /> {matched ? 'View repository' : 'View GitHub profile'}
          </a>
          {p.demo && (
            <a className="btn btn-gold btn-sm" href={p.demo} target="_blank" rel="noopener noreferrer">
              <ExternalLink size={15} aria-hidden /> Live demo
            </a>
          )}
        </div>}
      </div>
    </article>
  )
}
