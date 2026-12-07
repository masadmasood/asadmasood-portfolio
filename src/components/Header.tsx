import logo from '@/assets/logo-navy.png'
import { useHideOnScroll } from '@/hooks'

export default function Header() {
  const hidden = useHideOnScroll()
  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 flex justify-center pt-4 transition-transform duration-500 ease-[cubic-bezier(.2,.7,.1,1)] ${
        hidden ? '-translate-y-[130%]' : 'translate-y-0'
      }`}
    >
      <a
        href="#top"
        aria-label="Asad Masood, back to top"
        className="flex h-14 w-24 items-center justify-center rounded-full border border-navy/10 bg-paper/80 shadow-[0_8px_30px_-12px_rgba(30,43,71,0.25)] backdrop-blur-md transition-colors hover:bg-paper"
      >
        <img src={logo} alt="" className="h-8 w-auto" />
      </a>
    </header>
  )
}
