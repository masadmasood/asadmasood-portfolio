/** Label that rolls up on hover while a copy rises from the bottom. Parent needs the `group` class. */
export default function RollLabel({ children }: { children: string }) {
  return (
    <span className="relative inline-block overflow-hidden align-middle leading-[1.3]">
      <span className="block transition-transform duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:-translate-y-full">
        {children}
      </span>
      <span
        aria-hidden
        className="absolute inset-x-0 top-0 block translate-y-full transition-transform duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:translate-y-0"
      >
        {children}
      </span>
    </span>
  )
}
