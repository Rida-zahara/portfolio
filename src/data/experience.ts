export interface Experience {
  organization: string
  designation: string
  period?: string
  description: string
  tech: string[]
}

export const experience: Experience[] = [
  {
    organization: 'Qmark Technolabs, Ernakulam',
    designation: 'ML Engineer, Data Analyst & R&D Specialist · Launchpad Internship Program',
    period: 'Feb 2026 – Aug 2026 (27 Feb – 11 Aug 2026 per certificate)',
    description:
      'Developed machine learning models and supported end-to-end model development workflows. Performed data analysis and built data collection, scraping and labeling pipelines for model training. Researched and prototyped generative AI solutions, and created web content supporting the company\u2019s technical and product communication.',
    tech: ['Python', 'Machine Learning', 'Generative AI', 'Data labeling', 'Web scraping'],
  },
  {
    organization: 'CodSoft',
    designation: 'Machine Learning Engineer Intern (virtual)',
    period: 'Dec 2025 – Jan 2026',
    description: 'Four-week virtual internship in machine learning, focused on hands-on learning and project tasks.',
    tech: ['Python', 'Machine Learning'],
  },
  {
    organization: 'Techmaghi',
    designation: 'Data Science & AI Trainee',
    period: 'Oct 2025 – Dec 2025',
    description: 'Two-month course in artificial intelligence with Python.',
    tech: ['Python', 'AI'],
  },
  {
    organization: 'NeST Cyber Campus',
    designation: 'AI & ML Intern',
    period: 'June 2025 (13–28 June, 14 days)',
    description: 'Short internship covering artificial intelligence and machine learning, completed in my fourth semester.',
    tech: ['AI', 'Machine Learning'],
  },
  {
    organization: 'TechnoHacks EduTech',
    designation: 'Java Developer Intern',
    period: '23 May – 22 June 2025',
    description:
      'Completed a Java Development internship. The company\u2019s recommendation letter notes that assigned tasks and projects were finished on schedule and that I took on leadership responsibilities within the team.',
    tech: ['Java'],
  },
  {
    organization: 'Genzee Technologies LLP',
    designation: 'Flutter Developer Intern',
    period: 'Jun 2024 – Jul 2024',
    description: 'Internship in Flutter and mobile application development. I also attended Genzee\u2019s state-level webinar on career options and industry orientation for engineers (6 July 2024).',
    tech: ['Flutter', 'Dart'],
  },
]
