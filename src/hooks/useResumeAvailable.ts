import { useEffect, useState } from 'react'
import { profile } from '../data/profile'

/** True only when public/resume.pdf really exists, so buttons are never dead links. */
export function useResumeAvailable() {
  const [ok, setOk] = useState<boolean | null>(null)
  useEffect(() => {
    fetch(profile.resumeFile, { method: 'HEAD' })
      .then((r) => setOk(r.ok && (r.headers.get('content-type') || '').includes('pdf')))
      .catch(() => setOk(false))
  }, [])
  return ok
}
