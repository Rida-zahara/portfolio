import { BadgeCheck, ExternalLink } from 'lucide-react'
import type { Certification } from '../data/certifications'

export function CertificateCard({ cert, onOpen }: { cert: Certification; onOpen?: () => void }) {
  return (
    <article className="cert">
      {cert.image ? (
        <button className="cert-img" onClick={onOpen} aria-label={`Preview ${cert.title} certificate`}>
          <img src={cert.image} alt={`${cert.title} certificate from ${cert.organization}`} loading="lazy" />
        </button>
      ) : (
        <div className="cert-img cert-empty"><BadgeCheck size={28} aria-hidden /><span>Certificate image to be added</span></div>
      )}
      <div className="cert-body">
        <p className="cert-org">{cert.organization}</p>
        <h3>{cert.title}</h3>
        {cert.note && <p className="cert-note">{cert.note}</p>}
        <p className="cert-meta">{[cert.date, cert.credentialId && `ID ${cert.credentialId}`].filter(Boolean).join(' · ')}</p>
        {cert.verifyUrl && <a href={cert.verifyUrl} target="_blank" rel="noopener noreferrer" className="inline-link"><ExternalLink size={14} aria-hidden /> Verify credential</a>}
      </div>
    </article>
  )
}
