import { useEffect, useRef } from 'react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'

export interface LightboxItem { src: string; alt: string; title: string; subtitle?: string }
interface Props { items: LightboxItem[]; index: number; onClose: () => void; onIndex: (i: number) => void }

export function GalleryLightbox({ items, index, onClose, onIndex }: Props) {
  const closeRef = useRef<HTMLButtonElement>(null)
  const item = items[index]
  const prev = () => onIndex((index - 1 + items.length) % items.length)
  const next = () => onIndex((index + 1) % items.length)

  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null
    closeRef.current?.focus()
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = ''; opener?.focus() }
  }, [])

  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      else if (e.key === 'ArrowLeft') prev()
      else if (e.key === 'ArrowRight') next()
      else if (e.key === 'Tab') { e.preventDefault(); closeRef.current?.focus() }
    }
    window.addEventListener('keydown', key)
    return () => window.removeEventListener('keydown', key)
  })

  return (
    <div className="lightbox" role="dialog" aria-modal="true" aria-label={item.title} onClick={onClose}>
      <button ref={closeRef} className="lb-close icon-btn" aria-label="Close preview" onClick={onClose}><X size={24} /></button>
      {items.length > 1 && <button className="lb-nav lb-prev icon-btn" aria-label="Previous image" onClick={(e) => { e.stopPropagation(); prev() }}><ChevronLeft size={28} /></button>}
      <figure onClick={(e) => e.stopPropagation()}>
        <img src={item.src} alt={item.alt} />
        <figcaption><strong>{item.title}</strong>{item.subtitle && <span>{item.subtitle}</span>}<small>{index + 1} / {items.length}</small></figcaption>
      </figure>
      {items.length > 1 && <button className="lb-nav lb-next icon-btn" aria-label="Next image" onClick={(e) => { e.stopPropagation(); next() }}><ChevronRight size={28} /></button>}
    </div>
  )
}
