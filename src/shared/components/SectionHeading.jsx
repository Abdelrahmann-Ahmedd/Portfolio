export default function SectionHeading({ eyebrow, title, children }) {
  return (
    <header className="max-w-3xl">
      {eyebrow ? (
        <p className="text-xs font-semibold tracking-[0.22em] text-gold uppercase">{eyebrow}</p>
      ) : null}
      <h1 className="mt-3 font-display text-[2rem] leading-[1.15] text-cream sm:text-5xl">{title}</h1>
      {children ? <div className="mt-4 text-base leading-7 text-mist">{children}</div> : null}
    </header>
  )
}
