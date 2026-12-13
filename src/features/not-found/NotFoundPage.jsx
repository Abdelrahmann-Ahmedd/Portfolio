import { Link } from 'react-router'

export default function NotFoundPage() {
  return (
    <section className="flex min-h-[50vh] flex-col items-start justify-center">
      <p className="font-display text-7xl text-gold">404</p>
      <h1 className="mt-3 font-display text-4xl text-cream">This page is not on the site.</h1>
      <p className="mt-3 max-w-md text-mist">The address does not match a section of the portfolio.</p>
      <Link
        to="/"
        className="mt-6 rounded-full bg-gold px-5 py-2.5 text-sm font-semibold text-canvas focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
      >
        Back to about
      </Link>
    </section>
  )
}
