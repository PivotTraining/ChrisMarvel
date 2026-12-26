'use client'

import { useEffect } from 'react'

/* Runs the opening of the page: scrolling plays the door frames, brings the
   captions in and out, and lights up the question word by word. The page reads
   fine without any of this, and readers who ask their phone for less motion get
   the still version, which lives in the page's own styles. */

const FRAMES = 48
const src = (i: number) => `/images/go-nervous-door/${String(i).padStart(2, '0')}.webp`
const clamp = (x: number) => Math.min(1, Math.max(0, x))

export default function DoorMotion() {
  useEffect(() => {
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const cleanups: (() => void)[] = []

    // Doors in the Five to Go row. The first one opens by itself as a hint.
    const row = document.getElementById('dr-row')
    const flip = (door: Element, open: boolean) => door.setAttribute('aria-expanded', String(open))
    const onTap = (e: Event) => {
      const door = (e.target as Element).closest('.dr-door')
      if (door) flip(door, door.getAttribute('aria-expanded') !== 'true')
    }
    row?.addEventListener('click', onTap)
    cleanups.push(() => row?.removeEventListener('click', onTap))
    const first = row?.querySelector('.dr-door')
    if (first && 'IntersectionObserver' in window) {
      const hint = new IntersectionObserver(
        ([e]) => {
          if (!e.isIntersecting) return
          hint.disconnect()
          setTimeout(() => flip(first, true), 350)
        },
        { threshold: 0.6 },
      )
      hint.observe(first)
      cleanups.push(() => hint.disconnect())
    }

    if (calm) return () => cleanups.forEach((f) => f())

    // Lower sections rise in as they arrive. Anything already on screen stays put.
    const rise = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (!e.isIntersecting) return
          e.target.classList.remove('dr-wait')
          rise.unobserve(e.target)
        }),
      { rootMargin: '0px 0px -8% 0px' },
    )
    document.querySelectorAll('.dr-rise').forEach((el) => {
      if (el.getBoundingClientRect().top < window.innerHeight) return
      el.classList.add('dr-wait')
      rise.observe(el)
    })
    cleanups.push(() => rise.disconnect())

    const film = document.getElementById('dr-film')
    const canvas = document.getElementById('dr-canvas') as HTMLCanvasElement | null
    const shade = document.getElementById('dr-shade')
    const hintEl = document.getElementById('dr-hint')
    const question = document.getElementById('dr-question')
    const ctx = canvas?.getContext('2d')
    if (!film || !canvas || !ctx || !shade || !hintEl || !question) return () => cleanups.forEach((f) => f())
    const caps = [...film.querySelectorAll<HTMLElement>('.dr-cap')].map((el) => ({
      el,
      from: Number(el.dataset.from),
      to: Number(el.dataset.to),
    }))
    const words = [...question.querySelectorAll<HTMLElement>('.dr-w')]

    const frames: (HTMLImageElement | null)[] = Array(FRAMES).fill(null)
    let stopped = false
    let dirty = true
    const load = (i: number) =>
      new Promise<void>((done) => {
        const img = new Image()
        img.decoding = 'async'
        img.onload = () => {
          frames[i] = img
          dirty = true
          done()
        }
        img.onerror = () => done()
        img.src = src(i)
      })
    // Every fourth frame comes first, so the door works early, then the ones between.
    const loadAll = async () => {
      await load(0)
      const net = (navigator as { connection?: { saveData?: boolean; effectiveType?: string } }).connection
      const light = net?.saveData || /2g/.test(net?.effectiveType || '')
      const order = Array.from({ length: FRAMES - 1 }, (_, i) => i + 1).filter((i) => !light || i % 4 === 0 || i === FRAMES - 1)
      order.sort((a, b) => Number(a % 4 !== 0) - Number(b % 4 !== 0) || a - b)
      let next = 0
      await Promise.all(
        Array.from({ length: 6 }, async () => {
          while (next < order.length && !stopped) await load(order[next++])
        }),
      )
    }
    loadAll()

    const nearest = (i: number) => {
      for (let d = 0; d < FRAMES; d++) {
        if (frames[i - d]) return frames[i - d]
        if (frames[i + d]) return frames[i + d]
      }
      return null
    }
    const draw = (t: number) => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2)
      const w = Math.round(canvas.clientWidth * ratio)
      const h = Math.round(canvas.clientHeight * ratio)
      if (!w || !h) return
      if (canvas.width !== w) canvas.width = w
      if (canvas.height !== h) canvas.height = h
      const at = clamp(t) * (FRAMES - 1)
      const i = Math.floor(at)
      const a = nearest(i)
      const b = frames[i] ? frames[i + 1] : null
      if (!a) return
      const scale = Math.max(w / a.width, h / a.height)
      const box = [(w - a.width * scale) / 2, (h - a.height * scale) / 2, a.width * scale, a.height * scale] as const
      ctx.globalAlpha = 1
      ctx.drawImage(a, ...box)
      if (b && at > i) {
        ctx.globalAlpha = at - i
        ctx.drawImage(b, ...box)
      }
    }

    const progress = (el: Element) => {
      const r = el.getBoundingClientRect()
      return clamp(-r.top / Math.max(1, r.height - window.innerHeight))
    }
    const OPEN = 0.9 // the door film ends here, and the last caption holds after it
    let now = -1
    let raf = 0
    const tick = () => {
      raf = 0
      let target = progress(film)
      // Settle on a whole frame so the picture is sharp whenever scrolling stops.
      if (target < OPEN) target = (Math.round((target / OPEN) * (FRAMES - 1)) / (FRAMES - 1)) * OPEN
      const before = now
      now = now < 0 ? target : now + (target - now) * 0.18
      if (Math.abs(target - now) < 0.0005) now = target
      if (dirty || now !== before) {
        dirty = false
        draw(now / OPEN)
        for (const c of caps) {
          const o = clamp((now - c.from) / 0.05) * clamp((c.to - now) / 0.05)
          c.el.style.opacity = String(o)
          c.el.style.transform = `translateY(${(1 - clamp((now - c.from) / 0.08)) * 24}px)`
          c.el.style.visibility = o > 0.02 ? 'visible' : 'hidden'
        }
        shade.style.opacity = String(clamp((now - 0.84) / 0.06))
        hintEl.style.opacity = String(clamp(1 - now / 0.05))
      }
      const p = progress(question) * 1.25
      words.forEach((w, i) => {
        w.style.opacity = String(0.09 + 0.91 * clamp(p * words.length - i))
      })
      if (now !== target || dirty) wake()
    }
    const wake = () => {
      if (!raf && !stopped) raf = requestAnimationFrame(tick)
    }
    const redraw = () => {
      dirty = true
      wake()
    }
    window.addEventListener('scroll', wake, { passive: true })
    window.addEventListener('resize', redraw)
    // Frames arrive after the first paint, so check for new ones while they load.
    const poll = window.setInterval(() => {
      if (dirty) wake()
      if (frames.every(Boolean)) window.clearInterval(poll)
    }, 120)
    wake()
    cleanups.push(() => {
      stopped = true
      window.removeEventListener('scroll', wake)
      window.removeEventListener('resize', redraw)
      window.clearInterval(poll)
      cancelAnimationFrame(raf)
    })
    return () => cleanups.forEach((f) => f())
  }, [])

  return null
}
