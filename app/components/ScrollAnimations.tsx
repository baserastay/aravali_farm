'use client'

import { useEffect } from 'react'
import { usePathname } from 'next/navigation'

// Site-wide scroll reveal. Animates individual items on every page (headings, text,
// images, cards, footer columns) as they scroll into view, staggered within each group.
// Uses the CSS `translate` property, so components' own `transform` effects keep working.
const ITEMS = [
  'h1', 'h2', 'h3', 'h4', 'p', 'img', 'video', 'iframe', 'form', 'article', 'li',
  '[class*="card"]', '[style*="grid"] > *', '[class*="grid"] > *', '[class*="chips"]', '[class*="cta"]', '[class*="actions"]', '[class*="divider"]',
].map((s) => `body ${s}`).join(',')

// Moving parts (carousels, sliders): animate the whole block once, never its inside
const BLOCKS = '[class*="carousel-wrapper"], [class*="carousel-container"], .fh-gallery'

// Never touch
const SKIP = 'nav, header, footer, .nav-root, .slideshow-container, [role="dialog"], button, [class*="modal"], [class*="float"], [class*="fixed"]'

const NO_ANIMATION = ['/contact', '/farmhouse']

export default function ScrollAnimations() {
  const pathname = usePathname()

  useEffect(() => {
    // Pages that stay completely still (no scroll, hero, nav or hover animations)
    const still = NO_ANIMATION.some((p) => pathname === p || pathname?.startsWith(p + '/'))
    document.documentElement.classList.toggle('no-anim', still)
    if (still) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const groups = new Map<Element, HTMLElement[]>()
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return
          const target = e.target as HTMLElement
          io.unobserve(target)
          ;(groups.get(target) ?? [target]).forEach((el) => {
            el.classList.add('reveal-in')
            // once the entrance is over, make hover snappy
            const delay = parseInt(el.style.getPropertyValue('--reveal-delay')) || 0
            window.setTimeout(() => el.classList.add('reveal-done'), delay + 1200)
          })
        })
      },
      { threshold: 0.15, rootMargin: '0px 0px -100px 0px' }
    )

    const add = (el: HTMLElement, kind: string) => {
      el.dataset.reveal = '1'
      const sibs = el.parentElement ? Array.from(el.parentElement.children) : []
      el.style.setProperty('--reveal-delay', `${Math.min(Math.max(sibs.indexOf(el), 0), 6) * 150}ms`)
      el.classList.add('reveal', kind)
      io.observe(el)
    }

    const tag = () => {
      document.querySelectorAll<HTMLElement>(BLOCKS).forEach((el) => {
        if (el.dataset.reveal || el.closest(SKIP) || el.parentElement?.closest('.reveal')) return
        if (el.closest('.fh-card')) return // handled with the card below
        add(el, 'reveal-zoom')
      })
      // Farmhouse cards: one trigger per card, then a tight sequence inside it.
      // Gallery slides in from its side, details from the other, line by line.
      document.querySelectorAll<HTMLElement>('.fh-card').forEach((card) => {
        if (card.dataset.reveal) return
        card.dataset.reveal = 'group'
        const rev = card.classList.contains('rev')
        const parts: [HTMLElement, string][] = []
        const gallery = card.querySelector<HTMLElement>('.fh-gallery')
        if (gallery) parts.push([gallery, rev ? 'reveal-from-right' : 'reveal-from-left'])
        card.querySelectorAll<HTMLElement>('.fh-info > *').forEach((el) => {
          if (el.matches('.fh-hl, .fh-chips')) {
            el.dataset.reveal = '0'
            el.querySelectorAll<HTMLElement>(':scope > *').forEach((li) => parts.push([li, 'reveal-up-sm']))
          } else parts.push([el, rev ? 'reveal-from-left' : 'reveal-from-right'])
        })
        parts.forEach(([el, kind], i) => {
          el.dataset.reveal = '1'
          el.style.setProperty('--reveal-delay', `${i === 0 ? 0 : 150 + i * 60}ms`)
          el.classList.add('reveal', kind)
        })
        groups.set(card, parts.map(([el]) => el))
        io.observe(card)
      })

      document.querySelectorAll<HTMLElement>(ITEMS).forEach((el) => {
        if (el.dataset.reveal) return
        // Farmhouse cards are animated piece by piece above, not as one block
        if (el.matches('.fh-card')) { el.dataset.reveal = '0'; return }
        if (el.closest(SKIP) || el.closest(BLOCKS)) { el.dataset.reveal = '0'; return }
        // Already inside an animated item: let the parent carry it
        if (el.parentElement?.closest('.reveal')) return
        // Prefer the smallest units: a card animates itself, its children ride along
        if (getComputedStyle(el).position === 'fixed') { el.dataset.reveal = '0'; return }
        const sibs = el.parentElement ? Array.from(el.parentElement.children) : []
        const isCard = el.matches('article, [class*="card"], [style*="grid"] > *, [class*="grid"] > *')
        const kind = el.matches('img, video') ? 'reveal-zoom'
          : isCard ? (sibs.indexOf(el) % 2 === 0 ? 'reveal-left' : 'reveal-right')
          : 'reveal-up'
        add(el, kind)
      })
    }

    const raf = requestAnimationFrame(tag)
    let t: number | undefined
    const mo = new MutationObserver(() => { clearTimeout(t); t = window.setTimeout(tag, 120) })
    mo.observe(document.body, { childList: true, subtree: true })

    return () => { cancelAnimationFrame(raf); clearTimeout(t); io.disconnect(); mo.disconnect() }
  }, [pathname])

  return null
}
