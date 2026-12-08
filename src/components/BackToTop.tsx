import { useEffect, useState } from 'react'
import { ArrowUp } from 'lucide-react'
import { scrollToTarget } from '@/lib/smoothScroll'

const R = 21
const C = 2 * Math.PI * R

/** Floating bottom-right back-to-top control with a scroll-progress ring. */
export default function BackToTop() {
  const [progress, setProgress] = useState(0)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    let raf = 0
    const update = () => {
      raf = 0
      const max = document.documentElement.scrollHeight - window.innerHeight
      setProgress(max > 0 ? Math.min(1, window.scrollY / max) : 0)
      setVisible(window.scrollY > 700)
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <button
      type="button"
      onClick={() => scrollToTarget(0)}
      aria-label="Back to top"
      tabIndex={visible ? 0 : -1}
      className={`group fixed bottom-6 right-6 z-40 grid size-[3.25rem] cursor-pointer place-items-center rounded-full bg-white/80 text-navy shadow-[0_14px_34px_-14px_rgb(22_34_56/0.45)] backdrop-blur-md transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] hover:-translate-y-1 md:bottom-8 md:right-8 ${
        visible ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-4 opacity-0'
      }`}
    >
      <svg viewBox="0 0 52 52" className="absolute inset-0 size-full -rotate-90" aria-hidden>
        <circle cx="26" cy="26" r={R} fill="none" stroke="rgb(22 34 56 / 0.1)" strokeWidth="2" />
        <circle
          cx="26"
          cy="26"
          r={R}
          fill="none"
          stroke="var(--color-navy)"
          strokeWidth="2"
          strokeLinecap="round"
          strokeDasharray={C}
          strokeDashoffset={C * (1 - progress)}
        />
      </svg>
      <span className="relative block overflow-hidden">
        <ArrowUp
          size={18}
          strokeWidth={2}
          aria-hidden
          className="block transition-transform duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:-translate-y-6"
        />
        <ArrowUp
          size={18}
          strokeWidth={2}
          aria-hidden
          className="absolute left-0 top-0 block translate-y-6 transition-transform duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:translate-y-0"
        />
      </span>
    </button>
  )
}
