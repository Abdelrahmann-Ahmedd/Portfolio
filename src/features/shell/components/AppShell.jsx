import { useEffect, useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import { Outlet, useLocation } from 'react-router'
import BootScreen from './BootScreen'
import PageTransition from './PageTransition'
import ProfilePanel from './ProfilePanel'
import SiteNav from './SiteNav'

export default function AppShell() {
  const location = useLocation()
  const [booting, setBooting] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => setBooting(false), 700)
    return () => clearTimeout(timer)
  }, [])

  if (booting) return <BootScreen />

  return (
    <div className="relative min-h-screen bg-canvas">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-72 bg-[radial-gradient(ellipse_at_top,rgba(228,177,90,0.16),transparent_62%)]" />
      <div className="relative mx-auto flex max-w-7xl flex-col gap-4 p-3 sm:p-5 lg:flex-row lg:items-start lg:p-6">
        <ProfilePanel />
        <main className="min-w-0 flex-1 rounded-[28px] border border-line bg-surface/95 p-5 shadow-2xl shadow-black/30 sm:p-7 lg:p-10">
          <SiteNav />
          <AnimatePresence mode="wait">
            <PageTransition key={location.pathname}>
              <Outlet />
            </PageTransition>
          </AnimatePresence>
        </main>
      </div>
    </div>
  )
}
