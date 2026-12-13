export default function BootScreen() {
  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-canvas">
      <p className="font-display text-3xl text-cream">Abdelrahman Ahmed</p>
      <p className="mt-2 text-sm tracking-[0.22em] text-gold uppercase">Software Engineer</p>
      <span className="mt-8 h-px w-24 overflow-hidden bg-line">
        <span className="block h-full w-1/2 animate-[load_0.8s_ease-in-out_infinite] bg-gold" />
      </span>
    </div>
  )
}
