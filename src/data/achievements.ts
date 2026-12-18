export interface Achievement {
  title: string
  organization: string
  date?: string
  recognition: string
  description: string
  /** Paths under /public, e.g. '/gallery/proxpo-demo.jpg' */
  images?: string[]
}

export const achievements: Achievement[] = [
  {
    title: 'ProXpo 2026',
    organization: 'Department of Computer Science and Engineering',
    date: '2026',
    recognition: 'Project exhibitor',
    description:
      "Exhibited and demonstrated a multimodal deep learning project for Alzheimer's disease dementia assessment, presented with a project poster under the guidance of Ms. Akshaya Jayaraj.",
    images: ['/gallery/proxpo-demo.jpg'],
  },
  {
    title: "Mind Maze · Dextra'26",
    organization: 'Adi Shankara Institute of Engineering and Technology',
    date: '2026',
    recognition: 'First prize',
    description: "Won first prize in the Mind Maze event at Dextra'26 as part of a four-member team from S6 CSE C.",
    images: ['public/gallery/dextra26-mind-maze.jpg'],
  },
  {
    title: 'HackFIT 4.0',
    organization: 'FISAT',
    date: '6–8 March 2026',
    recognition: 'Participant',
    description: 'Actively took part in HackFIT 4.0, a 36-hour national-level hackathon organized by FFSC, ACM and FHC of the Department of Computer Science and Engineering, FISAT.',
    images: ['/gallery/fisat-team.jpg'],
  },
  {
    title: 'IEEE Returning Mothers Conference 2025',
    organization: 'IEEE · VNRVJIET, Hyderabad',
    date: '7–9 November 2025',
    recognition: '6th among 20 finalist teams',
    description:
      'Finished sixth among 20 finalist teams, from 256 submissions, at the conference Ideathon & Pitchfest, pitching Her Circle AI with team CircleX. Per the college magazine, the team was the only one representing Kerala.',
    images: ['/gallery/ieee-banner.jpg'],
  },
  {
    title: 'Young Innovators Programme (YIP 8.0)',
    organization: 'K-DISC, Government of Kerala',
    date: 'January – March 2026',
    recognition: 'Preliminary and District Level Winner',
    description:
      'Named a Preliminary winner (January 2026) and a District winner (March 2026) with an idea in the Fisheries and Ocean Sciences theme, and shortlisted for the State Level Evaluation. The team received a cash prize of ₹25,000.',
    images: ['/gallery/yip8-venue.jpg'],
  },
]
