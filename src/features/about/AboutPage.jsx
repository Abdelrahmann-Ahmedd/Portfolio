import { Link } from 'react-router'
import { ArrowUpRight } from 'lucide-react'
import SectionHeading from '../../shared/components/SectionHeading'
import { roles, services } from './data/services'
import { featuredProjects, categoryLabel } from '../projects/data/projects'

export default function AboutPage() {
  return (
    <section>
      <SectionHeading eyebrow="Cairo · Available for engineering roles" title="I build software across the stack.">
        <p>
          I am Abdelrahman Ahmed, a software engineer working with React and Next.js on the frontend and ASP.NET on
          the backend. I freelance, and I teach frontend development. I can join a team as a software engineer, a
          full-stack developer, or a focused frontend or backend engineer.
        </p>
      </SectionHeading>

      <ul className="mt-6 flex flex-wrap gap-2">
        {roles.map((role) => (
          <li key={role} className="rounded-full border border-line px-3 py-1 text-sm text-cream">
            {role}
          </li>
        ))}
      </ul>

      <div className="mt-10 grid gap-4 sm:grid-cols-2">
        {services.map((service) => {
          const ServiceIcon = service.icon
          return (
            <article key={service.title} className="rounded-3xl border border-line bg-canvas/60 p-5">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-surface-2 text-gold">
                <ServiceIcon size={20} aria-hidden="true" />
              </span>
              <h2 className="mt-4 font-display text-2xl text-cream">{service.title}</h2>
              <p className="mt-2 text-sm leading-6 text-mist">{service.text}</p>
            </article>
          )
        })}
      </div>

      <div className="mt-12 flex items-end justify-between gap-4">
        <h2 className="font-display text-3xl text-cream">Selected work</h2>
        <Link
          to="/projects"
          className="shrink-0 text-sm font-semibold text-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
        >
          All projects
        </Link>
      </div>

      <div className="mt-5 grid gap-4 md:grid-cols-3">
        {featuredProjects.map((project) => (
          <a
            key={project.id}
            href={project.url}
            target="_blank"
            rel="noreferrer"
            className="group overflow-hidden rounded-3xl border border-line bg-canvas/60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
          >
            <img src={project.image} alt="" className="h-36 w-full object-cover object-top" />
            <div className="p-4">
              <p className="text-xs font-semibold tracking-[0.16em] text-gold uppercase">
                {categoryLabel(project.category)}
              </p>
              <h3 className="mt-2 flex items-center justify-between gap-2 font-display text-xl text-cream">
                {project.title}
                <ArrowUpRight size={16} className="shrink-0 text-mist transition group-hover:text-gold" />
              </h3>
            </div>
          </a>
        ))}
      </div>

      <div className="mt-10 flex flex-wrap gap-3">
        <Link
          to="/contact"
          className="rounded-full bg-gold px-5 py-2.5 text-sm font-semibold text-canvas focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
        >
          Start a conversation
        </Link>
        <Link
          to="/resume"
          className="rounded-full border border-line px-5 py-2.5 text-sm font-semibold text-cream focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
        >
          Read the resume
        </Link>
      </div>
    </section>
  )
}
