import { useCallback, useEffect, useState } from 'react'

export interface Repo {
  id: number
  name: string
  description: string | null
  language: string | null
  html_url: string
  homepage: string | null
  pushed_at: string
  stargazers_count: number
  forks_count: number
  fork: boolean
}

export type RepoStatus = 'loading' | 'ready' | 'empty' | 'rate-limited' | 'error'

const user = import.meta.env.VITE_GITHUB_USERNAME || 'Rida-zahara'
const token = import.meta.env.VITE_GITHUB_TOKEN as string | undefined
const CACHE_KEY = `gh-repos:${user}`

export function useGithubRepos() {
  const [repos, setRepos] = useState<Repo[]>([])
  const [status, setStatus] = useState<RepoStatus>('loading')

  const load = useCallback(async () => {
    setStatus('loading')
    try {
      const res = await fetch(`https://api.github.com/users/${user}/repos?sort=updated&per_page=100`, {
        headers: { Accept: 'application/vnd.github+json', ...(token ? { Authorization: `Bearer ${token}` } : {}) },
      })
      if (res.status === 403 || res.status === 429) {
        const cached = readCache()
        if (cached.length) {
          setRepos(cached)
          setStatus('ready')
        } else setStatus('rate-limited')
        return
      }
      if (!res.ok) throw new Error(String(res.status))
      const data: Repo[] = await res.json()
      const clean = data.filter((r) => !r.fork)
      try { sessionStorage.setItem(CACHE_KEY, JSON.stringify(clean)) } catch { /* storage unavailable */ }
      setRepos(clean)
      setStatus(clean.length ? 'ready' : 'empty')
    } catch {
      const cached = readCache()
      if (cached.length) {
        setRepos(cached)
        setStatus('ready')
      } else setStatus('error')
    }
  }, [])

  useEffect(() => { void load() }, [load])

  return { repos, status, retry: load }
}

function readCache(): Repo[] {
  try { return JSON.parse(sessionStorage.getItem(CACHE_KEY) || '[]') } catch { return [] }
}
