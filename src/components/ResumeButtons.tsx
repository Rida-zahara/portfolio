import { Download, Eye } from 'lucide-react'
import { profile } from '../data/profile'
import { useResumeAvailable } from '../hooks/useResumeAvailable'

export function DownloadResume({ className = 'btn btn-gold' }: { className?: string }) {
  const ok = useResumeAvailable()
  if (ok === false)
    return (
      <span className={`${className} is-disabled`} role="note" title="Add public/resume.pdf to enable">
        <Download size={16} aria-hidden /> Resume coming soon
      </span>
    )
  return (
    <a className={className} href={profile.resumeFile} download={profile.resumeDownloadName}>
      <Download size={16} aria-hidden /> Download Resume
    </a>
  )
}

export function ViewResume({ className = 'btn btn-line' }: { className?: string }) {
  const ok = useResumeAvailable()
  if (ok === false) return null
  return (
    <a className={className} href={profile.resumeFile} target="_blank" rel="noopener noreferrer">
      <Eye size={16} aria-hidden /> View Resume
    </a>
  )
}
