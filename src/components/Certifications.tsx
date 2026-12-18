import { useMemo, useState } from 'react'
import { certifications, type CertCategory } from '../data/certifications'
import { CertificateCard } from './CertificateCard'
import { GalleryLightbox } from './GalleryLightbox'
import { Section } from './SectionHead'

const cats: ('All' | CertCategory)[] = ['All', 'Internships', 'Courses', 'Competitions', 'Workshops & Events']

export function Certifications() {
  const [cat, setCat] = useState<'All' | CertCategory>('All')
  const [lb, setLb] = useState<number | null>(null)
  const list = useMemo(() => certifications.filter((c) => cat === 'All' || c.category === cat), [cat])
  const withImg = list.filter((c) => c.image)
  const items = withImg.map((c) => ({ src: c.image!, alt: `${c.title} certificate`, title: c.title, subtitle: c.organization }))
  return (
    <Section id="certifications" title="Certifications" intro="Internships, courses, competitions and workshops, with the original documents.">
      <div className="filters" role="group" aria-label="Filter certificates">
        {cats.map((c) => <button key={c} aria-pressed={cat === c} onClick={() => setCat(c)}>{c}</button>)}
      </div>
      <div className="cert-grid">
        {list.map((c) => <CertificateCard key={c.title + c.organization} cert={c} onOpen={() => setLb(withImg.indexOf(c))} />)}
      </div>
      {lb !== null && <GalleryLightbox items={items} index={lb} onIndex={setLb} onClose={() => setLb(null)} />}
    </Section>
  )
}
