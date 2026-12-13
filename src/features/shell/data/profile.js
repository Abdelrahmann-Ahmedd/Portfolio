export const profile = {
  name: 'Abdelrahman Ahmed',
  role: 'Software Engineer',
  summary: 'Full-stack · Freelance · Instructor',
  location: 'Cairo, Egypt',
  email: 'abdelrahman.w164@gmail.com',
  phone: '(+20) 100-456-8918',
  phoneHref: 'tel:+201004568918',
  github: 'https://github.com/Abdelrahmann-Ahmedd',
  linkedin: 'https://www.linkedin.com/in/abdelrahman-ahmed-27457a316/',
}

export const navItems = [
  {
    to: '/',
    label: 'About',
    isActive: (path) => path === '/' || path === '/about',
  },
  {
    to: '/resume',
    label: 'Resume',
    isActive: (path) => path === '/resume',
  },
  {
    to: '/projects',
    label: 'Projects',
    isActive: (path) => path === '/projects' || path === '/portfolio',
  },
  {
    to: '/contact',
    label: 'Contact',
    isActive: (path) => path === '/contact',
  },
]
