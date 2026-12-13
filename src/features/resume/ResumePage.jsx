import SectionHeading from '../../shared/components/SectionHeading'
import { education, experience, skillGroups } from './data/resume'

export default function ResumePage() {
  return (
    <section>
      <SectionHeading eyebrow="Background" title="Education, experience, and the stack I use.">
        <p>
          Degree in computers and artificial intelligence, teaching in the classroom, freelance delivery, and an
          internship that started the web work. The stack covers React, Next.js, and ASP.NET.
        </p>
      </SectionHeading>

      <h2 className="mt-10 font-display text-3xl text-cream">Experience</h2>
      <ol className="mt-5 space-y-6 border-l border-gold/40 pl-6">
        {experience.map((item) => (
          <li key={item.role} className="relative">
            <span className="absolute top-1.5 -left-[31px] h-3 w-3 rounded-full bg-gold" />
            <h3 className="text-lg font-semibold text-cream">
              {item.role} <span className="font-normal text-mist">@ {item.org}</span>
            </h3>
            <p className="mt-1 text-sm text-gold">
              {item.time} · {item.place}
            </p>
            <ul className="mt-3 list-disc space-y-2 pl-4 text-sm leading-6 text-mist">
              {item.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </li>
        ))}
      </ol>

      <h2 className="mt-12 font-display text-3xl text-cream">Education</h2>
      <article className="relative mt-5 border-l border-gold/40 pl-6">
        <span className="absolute top-1.5 -left-[31px] h-3 w-3 rounded-full bg-gold" />
        <h3 className="text-lg font-semibold text-cream">{education.title}</h3>
        <p className="mt-1 text-mist">{education.school}</p>
        <p className="mt-1 text-sm text-gold">
          {education.time} · {education.place}
        </p>
        <ul className="mt-3 list-disc space-y-2 pl-4 text-sm leading-6 text-mist">
          {education.points.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
      </article>

      <h2 className="mt-12 font-display text-3xl text-cream">Skills</h2>
      <div className="mt-5 grid gap-4 md:grid-cols-2">
        {skillGroups.map((group) => (
          <article key={group.title} className="rounded-3xl border border-line bg-canvas/50 p-5">
            <h3 className="text-sm font-semibold tracking-[0.16em] text-gold uppercase">{group.title}</h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {group.items.map((item) => (
                <li key={item} className="rounded-full bg-surface-2 px-3 py-1 text-sm text-cream">
                  {item}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  )
}
