const items = ['Product Thinking', 'Interface Design', 'Full Stack Engineering', 'AI Integration', 'Reliable Delivery']

/** Slow, oversized band of capabilities between sections; decorative, so hidden from assistive tech. */
export default function CapabilityBand() {
  const row = (
    <div className="flex shrink-0 items-center">
      {items.map((item) => (
        <span key={item} className="flex items-center">
          <span className="whitespace-nowrap px-8 text-[clamp(2.75rem,6vw,5.5rem)] font-bold leading-none tracking-[-0.045em] text-navy/[0.08]">
            {item}
          </span>
          <span className="size-2.5 shrink-0 rounded-full bg-detail/35" />
        </span>
      ))}
    </div>
  )
  return (
    <div aria-hidden className="pointer-events-none select-none overflow-hidden bg-canvas pt-20 md:pt-28">
      <div className="marquee-track flex w-max">
        {row}
        {row}
      </div>
    </div>
  )
}
