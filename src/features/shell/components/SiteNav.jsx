import { NavLink, useLocation } from 'react-router'
import { navItems } from '../data/profile'

export default function SiteNav() {
  const { pathname } = useLocation()

  return (
    <nav aria-label="Primary" className="mb-8 flex flex-wrap gap-2">
      {navItems.map((item) => {
        const active = item.isActive(pathname)
        return (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.to === '/'}
            className={`rounded-full px-4 py-2 text-sm font-semibold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold ${
              active
                ? 'bg-gold text-canvas'
                : 'bg-surface-2 text-mist hover:text-cream'
            }`}
            aria-current={active ? 'page' : undefined}
          >
            {item.label}
          </NavLink>
        )
      })}
    </nav>
  )
}
