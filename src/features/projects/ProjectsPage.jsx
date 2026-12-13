import { useMemo, useState } from 'react'
import { motion as Motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import SectionHeading from '../../shared/components/SectionHeading'
import { categories, categoryLabel, projects } from './data/projects'

export default function ProjectsPage() {
  const [selected, setSelected] = useState('all')

  const visible = useMemo(
    () => (selected === 'all' ? projects : projects.filter((project) => project.category === selected)),
    [selected],
  )

  return (
    <section>
      <SectionHeading eyebrow="Work" title="Projects that show how I build.">
        <p>
          Interface, frontend, and full-stack samples. Backend work with ASP.NET is part of how I freelance and how I
          would join a product team. The public full-stack sample here is the employee system: a React client on a
          Spring Boot API.
        </p>
      </SectionHeading>

      <div className="mt-6 flex flex-wrap gap-2" role="group" aria-label="Filter projects">
        {categories.map((category) => {
          const active = selected === category.id
          const count =
            category.id === 'all'
              ? projects.length
              : projects.filter((project) => project.category === category.id).length
          return (
            <button
              key={category.id}
              type="button"
              onClick={() => setSelected(category.id)}
              className={`rounded-full px-4 py-2 text-sm font-semibold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold ${
                active ? 'bg-gold text-canvas' : 'bg-surface-2 text-mist hover:text-cream'
              }`}
              aria-pressed={active}
            >
              {category.label}
              <span className="ml-2 opacity-70">{count}</span>
            </button>
          )
        })}
      </div>

      <Motion.div
        key={selected}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="mt-6 grid gap-4 md:grid-cols-2"
      >
        {visible.map((project) => (
          <a
            key={project.id}
            href={project.url}
            target="_blank"
            rel="noreferrer"
            className="group flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-canvas/50 transition hover:border-gold/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
          >
            <img
              src={project.image}
              alt=""
              className="h-48 w-full object-cover object-top transition duration-500 group-hover:scale-[1.02] sm:h-52"
            />
            <div className="flex flex-1 flex-col p-5">
              <p className="text-xs font-semibold tracking-[0.16em] text-gold uppercase">
                {categoryLabel(project.category)}
              </p>
              <h2 className="mt-2 font-display text-2xl text-cream">{project.title}</h2>
              <p className="mt-2 text-sm leading-6 text-mist">{project.description}</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {project.stack.map((item) => (
                  <li key={item} className="rounded-full bg-surface-2 px-2.5 py-1 text-xs text-cream">
                    {item}
                  </li>
                ))}
              </ul>
              <span className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-gold">
                Open project
                <ArrowUpRight size={16} />
              </span>
            </div>
          </a>
        ))}
      </Motion.div>
    </section>
  )
}
