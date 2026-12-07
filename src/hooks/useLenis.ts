import { useEffect } from 'react'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/**
 * Smooth scrolling wired into GSAP's ticker so ScrollTrigger stays in sync.
 * Also smooths in-page anchors with an offset for the fixed navigation.
 * Disabled entirely when the user prefers reduced motion.
 */
export function useLenis(reducedMotion: boolean): void {
  useEffect(() => {
    if (reducedMotion) return

    const lenis = new Lenis({
      duration: 1.1,
      smoothWheel: true,
    })

    const onScroll = () => ScrollTrigger.update()
    lenis.on('scroll', onScroll)

    const onClick = (event: MouseEvent) => {
      const anchor = (event.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]')
      const id = anchor?.getAttribute('href')?.slice(1)
      if (!id) return
      const target = document.getElementById(id)
      if (!target) return
      event.preventDefault()
      lenis.scrollTo(target, { offset: -72 })
    }

    document.addEventListener('click', onClick)

    const raf = (time: number) => lenis.raf(time * 1000)
    gsap.ticker.add(raf)
    gsap.ticker.lagSmoothing(0)

    return () => {
      gsap.ticker.remove(raf)
      document.removeEventListener('click', onClick)
      lenis.off('scroll', onScroll)
      lenis.destroy()
    }
  }, [reducedMotion])
}
