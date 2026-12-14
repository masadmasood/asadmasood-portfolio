import { whenIntroReleased } from '@/lib/brand-intro-state'
import { startSmoothScroll } from '@/lib/smooth-scroll'
import { requestScrollFrame, subscribeToScroll } from '@/lib/scroll-ticker'

// Static Astro chapters share one observer, without hydrating their content.
function enterChapters() {
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        entry.target.classList.add('entered')
        observer.unobserve(entry.target)
      }
    },
    { rootMargin: '0px 0px -4%' },
  )
  document.querySelectorAll('[data-enter], .cs-article .section-title').forEach((element) => {
    // React owns the markup in lazy islands. Never change it before hydration.
    if (!element.closest('astro-island')) observer.observe(element)
  })
}

function coverDepth() {
  const cover = document.querySelector<HTMLElement>('#introduction')
  const photo = cover?.querySelector<HTMLElement>('.cs-hero-image')
  if (!cover || !photo) return () => {}
  const unsubscribe = subscribeToScroll(() => {
    if (window.scrollY > cover.offsetHeight + 100) return
    photo.style.translate = `0 ${window.scrollY * 0.16}px`
  })
  return () => {
    unsubscribe()
    photo.style.removeProperty('translate')
  }
}

// Move the cutout and its architectural backdrop on opposing planes.
function portraitDepth() {
  const hero = document.getElementById('top')
  const portrait = hero?.querySelector<HTMLElement>('.hero-portrait')
  if (!hero || !portrait || !matchMedia('(hover: hover) and (pointer: fine)').matches) return () => {}
  let x = 0,
    y = 0,
    pending = false
  const update = () => {
    pending = false
    portrait.style.setProperty('--drift-x', `${x}px`)
    portrait.style.setProperty('--drift-y', `${y}px`)
  }
  const move = (event: PointerEvent) => {
    x = event.type === 'pointerleave' ? 0 : (event.clientX / innerWidth - 0.5) * 21
    y = event.type === 'pointerleave' ? 0 : (event.clientY / innerHeight - 0.5) * 12
    if (!pending) requestAnimationFrame(update)
    pending = true
  }
  hero.addEventListener('pointermove', move)
  hero.addEventListener('pointerleave', move)
  return () => {
    hero.removeEventListener('pointermove', move)
    hero.removeEventListener('pointerleave', move)
    x = y = 0
    update()
  }
}

const reduced = matchMedia('(prefers-reduced-motion: reduce)')
let stop: (() => void)[] = []
function syncMotion() {
  stop.forEach((dispose) => dispose())
  stop = reduced.matches ? [] : [startSmoothScroll(), portraitDepth(), coverDepth()]
  requestScrollFrame()
}
whenIntroReleased(() => {
  enterChapters()
  syncMotion()
  reduced.addEventListener('change', syncMotion)
})
