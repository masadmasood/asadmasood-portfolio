import { useEffect, useState } from 'react'
import { ArrowUp } from 'lucide-react'
import { scrollToTarget } from '@/lib/smoothScroll'

/** Floating back-to-top arrow that fills with water as the page is scrolled. */
export default function BackToTop() {
  const [progress, setProgress] = useState(0)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    let raf = 0
    const update = () => {
      raf = 0
      const max = document.documentElement.scrollHeight - window.innerHeight
      setProgress(max > 0 ? Math.min(1, window.scrollY / max) : 0)
      setVisible(window.scrollY > 600)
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

  const level = `${(progress * 100).toFixed(2)}%`

  return (
    <button
      type="button"
      onClick={() => scrollToTarget(0)}
      aria-label={`Back to top (${Math.round(progress * 100)}% scrolled)`}
      tabIndex={visible ? 0 : -1}
      className={`group fixed bottom-5 right-5 z-40 size-14 cursor-pointer overflow-hidden rounded-full bg-white/85 shadow-[0_18px_40px_-16px_rgb(22_34_56/0.5),0_0_0_1px_rgb(22_34_56/0.08)] backdrop-blur-md transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.19,1,0.22,1)] hover:-translate-y-1 md:bottom-8 md:right-8 ${
        visible ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-6 opacity-0'
      }`}
    >
      {/* water level */}
      <span
        aria-hidden
        className="absolute inset-x-0 bottom-0 bg-navy transition-[height] duration-300 ease-out"
        style={{ height: level }}
      >
        <span
          className={`water-wave absolute inset-x-0 -top-[9px] h-[10px] bg-navy transition-opacity duration-300 ${
            progress > 0.01 && progress < 0.995 ? 'opacity-100' : 'opacity-0'
          }`}
        />
      </span>

      {/* arrow: navy above the water, white where submerged */}
      <span aria-hidden className="absolute inset-0 grid place-items-center text-navy">
        <ArrowUp size={19} strokeWidth={2} className="transition-transform duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:-translate-y-0.5" />
      </span>
      <span
        aria-hidden
        className="absolute inset-0 grid place-items-center text-white transition-[clip-path] duration-300 ease-out"
        style={{ clipPath: `inset(calc(100% - ${level} - 4px) 0 0 0)` }}
      >
        <ArrowUp size={19} strokeWidth={2} className="transition-transform duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:-translate-y-0.5" />
      </span>
    </button>
  )
}
