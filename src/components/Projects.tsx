import { Star, GitFork, RefreshCw } from 'lucide-react'
import { featuredProjects } from '../data/projects'
import { useGithubRepos, type Repo } from '../hooks/useGithubRepos'
import { ProjectCard } from './ProjectCard'
import { Section } from './SectionHead'

const fmt = (d: string) => new Date(d).toLocaleDateString('en-IN', { month: 'short', year: 'numeric' })

function findRepo(repos: Repo[], words: string[]) {
  return repos.find((r) => words.some((w) => r.name.toLowerCase().replace(/[^a-z0-9.]/g, '').includes(w.replace(/[^a-z0-9.]/g, ''))))
}

export function Projects() {
  const { repos, status, retry } = useGithubRepos()
  return (
    <Section id="projects" title="Projects" intro="Selected work, with live links to the real repositories on GitHub.">
      <div className="projects">
        {featuredProjects
          .map((p) => ({ p, url: p.repo ?? findRepo(repos, p.match)?.html_url }))
          .filter(({ p, url }) => !p.onlyIfFound || url)
          .map(({ p, url }, i) => (
            <ProjectCard key={p.title} project={p} repoUrl={url} matched={!!url} flip={i % 2 === 1} />
          ))}
      </div>

      <h3 className="sub" id="repos">All public repositories</h3>
      {status === 'loading' && <p className="note" role="status">Loading repositories from GitHub…</p>}
      {status === 'rate-limited' && (
        <p className="note" role="alert">
          GitHub&rsquo;s request limit was reached, so the live list can&rsquo;t load right now.{' '}
          <a href="https://github.com/Rida-zahara?tab=repositories" target="_blank" rel="noopener noreferrer">Browse the repositories on GitHub</a>
          {' '}or <button className="link-btn" onClick={retry}><RefreshCw size={13} aria-hidden /> try again</button>.
        </p>
      )}
      {status === 'error' && (
        <p className="note" role="alert">
          The repository list couldn&rsquo;t be loaded. Check your connection and <button className="link-btn" onClick={retry}><RefreshCw size={13} aria-hidden /> try again</button>.
        </p>
      )}
      {status === 'empty' && <p className="note">No public repositories to show yet.</p>}
      {status === 'ready' && (
        <ul className="repo-grid">
          {repos.map((r) => (
            <li key={r.id}>
              <a href={r.html_url} target="_blank" rel="noopener noreferrer" className="repo">
                <strong>{r.name}</strong>
                <span>{r.description || 'No description provided.'}</span>
                <small>
                  {r.language && <em>{r.language}</em>}
                  <span>Updated {fmt(r.pushed_at)}</span>
                  <span title="Stars"><Star size={12} aria-hidden /> {r.stargazers_count}</span>
                  <span title="Forks"><GitFork size={12} aria-hidden /> {r.forks_count}</span>
                </small>
              </a>
            </li>
          ))}
        </ul>
      )}
    </Section>
  )
}
