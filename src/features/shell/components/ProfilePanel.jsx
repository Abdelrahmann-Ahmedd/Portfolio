import { Briefcase, Mail, MapPin, Phone } from 'lucide-react'
import { GithubIcon, LinkedinIcon } from './BrandIcons'
import avatar from '../../../assets/stylish-spectacles-guy-3d-avatar-character-illustrations-png.webp'
import { profile } from '../data/profile'

const contacts = [
  { icon: Mail, label: 'Email', value: profile.email, href: `mailto:${profile.email}` },
  { icon: Phone, label: 'Phone', value: profile.phone, href: profile.phoneHref },
  { icon: Briefcase, label: 'Work', value: 'Freelance & Instructor', href: null },
  { icon: MapPin, label: 'Location', value: profile.location, href: null },
]

export default function ProfilePanel() {
  return (
    <aside className="w-full shrink-0 rounded-[28px] border border-line bg-surface p-5 shadow-2xl shadow-black/30 lg:sticky lg:top-6 lg:max-h-[calc(100vh-3rem)] lg:w-[300px] lg:overflow-y-auto lg:p-6">
      <div className="flex items-center gap-4 lg:flex-col lg:text-center">
        <img
          src={avatar}
          alt=""
          className="h-20 w-20 rounded-full object-cover ring-2 ring-gold/60 lg:h-36 lg:w-36"
        />
        <div>
          <h2 className="font-display text-2xl leading-tight text-cream">{profile.name}</h2>
          <p className="mt-2 inline-flex rounded-full bg-surface-2 px-3 py-1 text-xs font-semibold tracking-wide text-gold">
            {profile.role}
          </p>
          <p className="mt-2 text-sm text-mist">{profile.summary}</p>
        </div>
      </div>

      <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
        {contacts.map((item) => {
          const ItemIcon = item.icon
          const body = (
            <>
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-surface-2 text-gold">
                <ItemIcon size={18} aria-hidden="true" />
              </span>
              <span className="min-w-0">
                <span className="block text-xs text-mist">{item.label}</span>
                <span className="block text-sm break-all text-cream">{item.value}</span>
              </span>
            </>
          )

          return (
            <li key={item.label}>
              {item.href ? (
                <a
                  href={item.href}
                  className="flex items-center gap-3 rounded-2xl p-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                >
                  {body}
                </a>
              ) : (
                <div className="flex items-center gap-3 p-1">{body}</div>
              )}
            </li>
          )
        })}
      </ul>

      <div className="mt-5 flex gap-3 lg:justify-center">
        <a
          href={profile.github}
          target="_blank"
          rel="noreferrer"
          aria-label="GitHub"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-line text-cream transition hover:border-gold hover:text-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
        >
          <GithubIcon />
        </a>
        <a
          href={profile.linkedin}
          target="_blank"
          rel="noreferrer"
          aria-label="LinkedIn"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-line text-cream transition hover:border-gold hover:text-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
        >
          <LinkedinIcon />
        </a>
      </div>
    </aside>
  )
}
