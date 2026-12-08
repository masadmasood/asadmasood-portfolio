/** First focusable element: lets keyboard users jump past the navigation. */
export default function SkipLink() {
  return (
    <a
      href="#main"
      className="fixed left-4 top-4 z-[60] -translate-y-24 rounded-full bg-navy px-5 py-3 text-sm font-medium text-white shadow-lg transition-transform duration-200 focus-visible:translate-y-0"
    >
      Skip to content
    </a>
  )
}
