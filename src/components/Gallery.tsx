import { useMemo, useState } from 'react'
import { galleryCategories, galleryItems, type GalleryCategory } from '../data/gallery'
import { GalleryLightbox } from './GalleryLightbox'
import { Section } from './SectionHead'

export function Gallery() {
  const [cat, setCat] = useState<'All' | GalleryCategory>('All')
  const [lb, setLb] = useState<number | null>(null)
  const list = useMemo(() => galleryItems.filter((g) => cat === 'All' || g.category === cat), [cat])
  const items = list.map((g) => ({ src: g.src, alt: g.alt, title: g.caption, subtitle: [g.event, g.date].filter(Boolean).join(', ') }))
  const used = new Set(galleryItems.map((g) => g.category))
  const cats = galleryCategories.filter((c) => used.has(c))

  return (
    <Section id="gallery" title="Beyond the code" intro="Hackathons, exhibitions, presentations and events along the way.">
      {galleryItems.length === 0 ? (
        <p className="note">Photos are on their way. Add images to <code>public/gallery</code> and list them in <code>src/data/gallery.ts</code>.</p>
      ) : (
        <>
          <div className="filters" role="group" aria-label="Filter gallery">
            {(['All', ...cats] as const).map((c) => <button key={c} aria-pressed={cat === c} onClick={() => setCat(c)}>{c}</button>)}
          </div>
          <div className="masonry">
            {list.map((g, i) => (
              <button key={g.src} className={`tile ${g.shape ?? 'landscape'}`} onClick={() => setLb(i)} aria-label={`Open ${g.caption}`}>
                <img src={g.src} alt={g.alt} loading="lazy" />
                <span className="tile-cap"><strong>{g.caption}</strong><small>{[g.event, g.date].filter(Boolean).join(', ')}</small></span>
              </button>
            ))}
          </div>
          {lb !== null && <GalleryLightbox items={items} index={lb} onIndex={setLb} onClose={() => setLb(null)} />}
        </>
      )}
    </Section>
  )
}
