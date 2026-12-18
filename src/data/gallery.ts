export type GalleryCategory =
  | 'Hackathons & Competitions'
  | 'Project Exhibitions'
  | 'Presentations'
  | 'Achievements & Awards'
  | 'Posters & Publications'
  | 'Events & Networking'

export interface GalleryItem {
  src: string // path under /public, e.g. '/gallery/proxpo-wide.jpg'
  alt: string
  caption: string
  event?: string
  date?: string
  category: GalleryCategory
  /** 'landscape' | 'portrait' | 'square' controls the masonry tile height */
  shape?: 'landscape' | 'portrait' | 'square'
}

export const galleryCategories: GalleryCategory[] = [
  'Hackathons & Competitions',
  'Project Exhibitions',
  'Presentations',
  'Achievements & Awards',
  'Posters & Publications',
  'Events & Networking',
]

/**
 * Add photos to public/gallery/ and list them here. Example:
 * { src: '/gallery/proxpo-wide.jpg', alt: 'Project booths at ProXpo 2026', caption: 'Project booths',
 *   event: 'ProXpo 2026', date: '2026', category: 'Project Exhibitions', shape: 'landscape' }
 */
const g = (file: string) => `/gallery/${file}.jpg`

export const galleryItems: GalleryItem[] = [
  { src: g('proxpo-exhibition-hall'), alt: 'Overhead view of project booths and posters in the exhibition hall', caption: 'Project booths across the exhibition hall', event: 'ProXpo 2026', date: '2026', category: 'Project Exhibitions', shape: 'landscape' },
  { src: g('proxpo-demo'), alt: 'Team demonstrating a project on a laptop beside the ProXpo 2026 poster', caption: "Demonstrating the multimodal Alzheimer's assessment project", event: 'ProXpo 2026', date: '2026', category: 'Project Exhibitions', shape: 'portrait' },
  { src: g('yip8-district-winners'), alt: 'Congratulations poster for YIP 8.0 district level winners', caption: 'District Level Winners, shortlisted for State Level Evaluation', event: 'Young Innovators Programme 8.0', category: 'Achievements & Awards', shape: 'portrait' },
  { src: g('dextra26-mind-maze'), alt: "Dextra'26 winners poster listing Mind Maze first prize", caption: 'Mind Maze, first prize', event: "Dextra'26", date: '2026', category: 'Achievements & Awards', shape: 'portrait' },
  { src: g('ieee-top6'), alt: 'Congratulations poster for a top 6 finish at the IEEE Returning Mothers Conference Ideathon and Pitchfest', caption: 'Top 6 finish at the Ideathon & Pitchfest', event: 'IEEE Returning Mothers Conference 2025', date: '7–9 November 2025', category: 'Achievements & Awards', shape: 'portrait' },
  { src: g('yip8-venue'), alt: 'Four team members standing in front of the Young Innovators Programme 8.0 banner', caption: 'With the team at the YIP 8.0 venue', event: 'Young Innovators Programme 8.0', category: 'Hackathons & Competitions', shape: 'portrait' },
  { src: g('fisat-team'), alt: 'Four participants giving thumbs up in front of the FISAT building', caption: 'Team outside FISAT', event: 'HackFIT 4.0, FISAT', date: 'March 2026', category: 'Hackathons & Competitions', shape: 'portrait' },
  { src: g('ieee-pitch'), alt: 'Team presenting the idea Her Circle AI on stage', caption: 'Pitching Her Circle AI (team CircleX)', event: 'IEEE Returning Mothers Conference 2025', date: '2025', category: 'Presentations', shape: 'landscape' },
  { src: g('ieee-banner'), alt: 'Four attendees under the IEEE Returning Mothers Conference 2025 banner', caption: 'At the conference entrance, VNRVJIET Hyderabad', event: 'IEEE Returning Mothers Conference 2025', date: '7–9 November 2025', category: 'Events & Networking', shape: 'portrait' },
  { src: g('ieee-audience'), alt: 'Audience seated in the VNRVJIET auditorium', caption: 'Audience in the VNRVJIET auditorium', event: 'IEEE Returning Mothers Conference 2025', date: '2025', category: 'Events & Networking', shape: 'landscape' },
  { src: g('team-neuroglow'), alt: 'Team NeuroGlow from ASIET in conversation', caption: 'Team NeuroGlow from ASIET', category: 'Events & Networking', shape: 'portrait' },
  { src: g('amal-jyothi'), alt: 'Group photo in front of Amal Jyothi College of Engineering, Kanjirapally', caption: 'Group photo at Amal Jyothi College of Engineering, Kanjirapally', category: 'Events & Networking', shape: 'portrait' },
  { src: g('team-stairs'), alt: 'Four teammates seated on a staircase', caption: 'With teammates', category: 'Events & Networking', shape: 'landscape' },
]
