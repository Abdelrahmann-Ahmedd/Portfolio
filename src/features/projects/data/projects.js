import technoStore from '../../../assets/Screenshot (164).png'
import weatherApp from '../../../assets/Screenshot (167).png'
import landingPage from '../../../assets/Screenshot (127).png'
import devsparksCrm from '../../../assets/Screenshot (126).png'
import restCountry from '../../../assets/Screenshot (125).png'
import productPage from '../../../assets/Screenshot (123).png'
import movieApp from '../../../assets/Screenshot (124).png'
import employeeSystem from '../../../assets/Screenshot (128).png'

export const categories = [
  { id: 'all', label: 'All' },
  { id: 'frontend', label: 'Frontend' },
  { id: 'fullstack', label: 'Full-stack' },
  { id: 'interface', label: 'Interface' },
]

export const projects = [
    {
    id: 'LandingPage',
    title: 'DevSparks LandingPage',
    category: 'frontend',
    description:
      'Bilingual (EN/AR RTL/LTR) landing page for DevSparks built with Next.js 16, React 19, and Tailwind v4, featuring dynamic CRM & Google Sheets lead capture, SEO schema, and API security.',
    stack: ['Nextjs', 'Tailwind','TypeScript'],
    url: 'https://devsparkslandingpage.vercel.app/en',
    image: landingPage,
  },
  {
    id: 'devsparks-crm',
    title: 'DevSparks CRM',
    category: 'fullstack',
    description:
      'Lead and pipeline management platform paired with a bilingual landing page. Syncs dynamic interests from the backend, normalizes track matching across Arabic and English views, and enforces strict TypeScript types for production builds.',
    stack: [
      'React',
      'TypeScript',
      'Vite',
      'Tailwind CSS',
      'TanStack Query',
      'Zustand',
      'React Hook Form',
      'Zod',
      'ASP.NET Core',
      'SQL Server',
    ],
    url: 'https://devsparks-crm.vercel.app/',
    image: devsparksCrm,
  },
  {
    id: 'techno-store',
    title: 'Techno Store',
    category: 'frontend',
    description:
      'E-commerce storefront built with Next.js and TypeScript. Catalog state is handled with Redux, and the layout is responsive with Bootstrap.',
    stack: ['Next.js', 'TypeScript', 'Redux', 'Bootstrap'],
    url: 'https://techno-store-33qe.vercel.app/',
    image: technoStore,
  },
  {
    id: 'weather-app',
    title: 'Weather App',
    category: 'frontend',
    description:
      'Weather interface in React and TypeScript. Location and forecast state live in Context, with a layout that adapts across screen sizes.',
    stack: ['React', 'TypeScript', 'Context API', 'Bootstrap'],
    url: 'https://abdelrahmann-ahmedd.github.io/weather-app/',
    image: weatherApp,
  },
  {
    id: 'employee-system',
    title: 'Employee System',
    category: 'fullstack',
    description:
      'CRUD system with a React client and a REST API built in Java and Spring Boot. It shows the same feature owned on both sides of the stack.',
    stack: ['React', 'Spring Boot', 'Java', 'REST'],
    url: 'https://github.com/Abdelrahmann-Ahmedd/React-Spring-FullStack-CRUD-System',
    image: employeeSystem,
  },
  {
    id: 'movie-app',
    title: 'Movie App',
    category: 'frontend',
    description: 'Movie browsing interface built with React and Bootstrap, laid out to stay readable on small screens.',
    stack: ['React', 'Bootstrap'],
    url: 'https://abdelrahmann-ahmedd.github.io/movie/',
    image: movieApp,
  },
  {
    id: 'rest-country',
    title: 'Rest Country',
    category: 'frontend',
    description: 'Country explorer built with React and Bootstrap, focused on responsive layout and clear information hierarchy.',
    stack: ['React', 'Bootstrap'],
    url: 'https://abdelrahmann-ahmedd.github.io/RestCountry/',
    image: restCountry,
  },
  {
    id: 'product-page',
    title: 'Product Page',
    category: 'interface',
    description:
      'Commerce product page in HTML, CSS, JavaScript, and Bootstrap, covering gallery, quantity, and a responsive product layout.',
    stack: ['HTML', 'CSS', 'JavaScript', 'Bootstrap'],
    url: 'https://abdelrahmann-ahmedd.github.io/ecommerce-product-page/',
    image: productPage,
  },
]

export const featuredProjects = projects.slice(0, 3)

export function categoryLabel(id) {
  return categories.find((category) => category.id === id)?.label ?? id
}
