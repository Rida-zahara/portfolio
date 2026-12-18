export type CertCategory = 'Internships' | 'Courses' | 'Competitions' | 'Workshops & Events'

export interface Certification {
  title: string
  organization: string
  category: CertCategory
  date?: string
  credentialId?: string
  /** Short extra detail, e.g. score or document type */
  note?: string
  verifyUrl?: string
  /** File in public/certificates/ */
  image?: string
}

const c = (file: string) => `/certificates/${file}.jpg`

export const certifications: Certification[] = [
  { title: 'Cloud Computing (Elite)', organization: 'NPTEL, IIT Kharagpur', category: 'Courses', date: 'Jul–Oct 2026', credentialId: 'NPTEL26CS150S554700185', note: '12-week course · consolidated score 73%', image: c('nptel-cloud-computing') },
  { title: 'Launchpad Internship Program', organization: 'Qmark Technolabs', category: 'Internships', date: '27 Feb – 11 Aug 2026', note: 'Internship certificate', image: c('qmark-internship') },
  { title: 'District Winner, Young Innovators Programme 8.0', organization: 'K-DISC, Government of Kerala', category: 'Competitions', date: 'March 2026', note: 'Idea ID 1194705 · Theme: Fisheries and Ocean Sciences', image: c('yip8-district-winner') },
  { title: 'HackFIT 4.0, 36-hour national-level hackathon', organization: 'FISAT (FFSC, ACM & FHC)', category: 'Competitions', date: '6–8 March 2026', note: 'Participation', image: c('hackfit4-participation') },
  { title: 'Artificial Intelligence with Python', organization: 'Techmaghi', category: 'Courses', date: 'Certificate dated 9 March 2026', credentialId: 'AIP10000126', note: '2-month course', image: c('techmaghi-ai-python') },
  { title: 'Preliminary Winner, Young Innovators Programme 8.0', organization: 'K-DISC, Government of Kerala', category: 'Competitions', date: 'January 2026', note: 'Idea ID 1194705 · Theme: Fisheries and Ocean Sciences', image: c('yip8-preliminary-winner') },
  { title: 'Machine Learning virtual internship', organization: 'CodSoft', category: 'Internships', date: '15 Dec 2025 – 15 Jan 2026', credentialId: 'BY25RY250219', note: 'Internship offer letter (4 weeks)', image: c('codsoft-ml-offer-letter') },
  { title: 'Network Fundamentals', organization: 'Infosys Springboard', category: 'Courses', date: '18 Sep 2025', note: 'Course completion', image: c('infosys-network-fundamentals') },
  { title: 'Artificial Intelligence & Machine Learning internship', organization: 'NeST Cyber Campus', category: 'Internships', date: '13–28 June 2025', credentialId: 'NCC/BT25/IS-671', note: '14-day internship', image: c('nest-ai-ml-internship') },
  { title: 'Basics of Python', organization: 'Infosys Springboard', category: 'Courses', date: '6 June 2025', note: 'Course completion', image: c('infosys-python-basics') },
  { title: 'Java Development internship', organization: 'TechnoHacks', category: 'Internships', date: '23 May – 22 June 2025', credentialId: 'TH09917', image: c('technohacks-java-internship') },
  { title: 'Letter of Recommendation', organization: 'TechnoHacks', category: 'Internships', date: '16 June 2025', credentialId: 'THI-0625B91', note: 'For the Java Development internship', image: c('technohacks-recommendation') },
  { title: 'Third place, Oppana (Arts Day Dhruvam 2025)', organization: 'Adi Shankara Institute of Engineering and Technology', category: 'Competitions', date: '18 Feb 2025', note: 'Certificate of Appreciation', image: c('dhruvam-oppana') },
  { title: 'Pydata Prodigy: Python Boot Camp for Data Management Professionals', organization: 'Additional Skill Acquisition Programme (ASAP) Kerala', category: 'Workshops & Events', date: '13–17 Jan 2025', note: 'Certificate of Participation', image: c('asap-pydata-bootcamp') },
  { title: 'Java Concepts', organization: 'Infosys Springboard', category: 'Courses', date: '7 Nov 2024', note: 'Course completion', image: c('infosys-java-concepts') },
  { title: 'Programming in Java (Elite)', organization: 'NPTEL, IIT Kharagpur', category: 'Courses', date: 'Jul–Oct 2024', credentialId: 'NPTEL24CS105S652101034', note: '12-week course · consolidated score 61%', image: c('nptel-java') },
  { title: 'Career Options and Industry Orientation for Engineers', organization: 'Genzee Technologies', category: 'Workshops & Events', date: '6 July 2024', credentialId: 'GTCSW0358', note: 'State-level webinar, participation', image: c('genzee-webinar') },
]
