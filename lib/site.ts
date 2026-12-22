export const site = {
  name: 'Ashwin Biju',
  role: 'Full Stack Developer',
  github: 'https://github.com/ashwin0004',
  linkedin: 'https://linkedin.com/in/ashwinbiju',
}

export const skillGroups = [
  {
    title: 'Languages & Foundations',
    items: ['HTML', 'CSS', 'JavaScript', 'TypeScript'],
  },
  { title: 'Frontend', items: ['React', 'Next.js'] },
  { title: 'Backend & Data', items: ['Node.js', 'Convex'] },
  { title: 'Workflow', items: ['Git', 'GitHub'] },
]

export type Project = {
  title: string
  description: string
  image: string
  category: string
  tags: string[]
  highlights: string[]
  demo?: string
  repo?: string
}

export const projects: Project[] = [
  {
    title: 'WriteOne',
    description:
      'A collaborative documentation and editing platform where teams write, organize and refine docs together in real time.',
    image: '/projects/writeone.png',
    category: 'Collaboration platform',
    tags: ['Next.js', 'TypeScript', 'Convex'],
    highlights: [
      'Real-time collaborative editing',
      'Nested docs & workspace organization',
      'Reactive backend with Convex',
    ],
  },
  {
    title: 'College Complaint Management System',
    description:
      'A web-based application that lets students file complaints and helps staff track, prioritize and resolve them transparently.',
    image: '/projects/complaints.png',
    category: 'Web application',
    tags: ['React', 'Node.js', 'JavaScript'],
    highlights: [
      'Student complaint submission flow',
      'Staff dashboard with status tracking',
      'Priority & department routing',
    ],
  },
]
