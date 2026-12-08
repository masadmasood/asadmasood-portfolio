import { useEffect, useState } from 'react'
import logoLight from '@/assets/logo-light.png'

type Props = {
  onReveal: () => void
  onDone: () => void
}

/** First-visit intro: the AM mark settles in, then a navy curtain lifts away. */
export default function Intro({ onReveal, onDone }: Props) {
  const [lifting, setLifting] = useState(false)

  useEffect(() => {
    const t1 = window.setTimeout(() => {
      setLifting(true)
      onReveal()
    }, 1250)
    const t2 = window.setTimeout(onDone, 1250 + 1000)
    return () => {
      window.clearTimeout(t1)
      window.clearTimeout(t2)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <div
      aria-hidden
      className={`fixed inset-0 z-[100] grid place-items-center bg-navy transition-transform duration-1000 ease-[cubic-bezier(0.76,0,0.24,1)] ${
        lifting ? '-translate-y-full' : 'translate-y-0'
      }`}
    >
      <div className={`flex flex-col items-center transition-[opacity,transform] duration-500 ${lifting ? '-translate-y-6 opacity-0' : ''}`}>
        <img src={logoLight} alt="" className="intro-mark h-16 w-auto md:h-20" />
        <span className="mt-8 block h-px w-32 overflow-hidden bg-white/15">
          <span className="intro-line block h-full w-full bg-white/80" />
        </span>
      </div>
    </div>
  )
}
