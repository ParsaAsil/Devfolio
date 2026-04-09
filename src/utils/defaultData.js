let _id = 100
export const uid = () => ++_id

export const defaultData = {
  name: 'Your Name',
  title: 'Full-Stack Developer',
  email: 'hello@example.com',
  location: 'Houston, TX',
  website: 'https://yoursite.com',
  github: 'github.com/username',
  linkedin: 'linkedin.com/in/username',
  summary:
    'Passionate developer building modern web applications and SaaS products. Focused on creating high-performance user experiences with clean, maintainable code.',
  skills: [
    'React',
    'Next.js',
    'TypeScript',
    'Node.js',
    'Supabase',
    'Tailwind CSS',
    'Python',
    'PostgreSQL',
  ],
  experience: [
    {
      id: 1,
      role: 'Founder & Developer',
      company: 'Web Studio',
      period: '2025 – Present',
      description:
        'Building local SEO-focused web solutions for small businesses. Delivering high-performance sites that improve search rankings and drive revenue.',
    },
    {
      id: 2,
      role: 'Full-Stack Developer',
      company: 'Freelance',
      period: '2023 – 2025',
      description:
        'Developed custom web apps and SaaS products using React, Node.js, and modern cloud infrastructure for 10+ clients.',
    },
  ],
  education: [
    {
      id: 1,
      degree: 'B.S. Computer Science',
      school: 'University of Houston',
      period: '2020 – 2024',
      description:
        'Focused on software engineering, data structures, algorithms, and web technologies.',
    },
  ],
  projects: [
    {
      id: 1,
      name: 'DevFolio',
      description:
        'Interactive developer resume builder with live preview, multiple templates, PDF export, dark mode, and localStorage persistence.',
      tech: ['React', 'Vite', 'html2canvas', 'jsPDF'],
      link: '',
    },
    {
      id: 2,
      name: 'TaskFlow',
      description:
        'Kanban-style project management tool with drag-and-drop, real-time updates, and team collaboration features.',
      tech: ['Next.js', 'Supabase', 'Stripe'],
      link: '',
    },
  ],
}
