import { useLayoutEffect, useRef, type ReactNode } from 'react'
import { gsap } from '@/animations/scroll'
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion'

interface RevealProps {
  children: ReactNode
  className?: string
  delay?: number
  y?: number
}

/**
 * Scroll-triggered entrance built on GSAP + ScrollTrigger.
 * Renders untouched content when the user prefers reduced motion.
 */
export default function Reveal({ children, className, delay = 0, y = 28 }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null)
  const reducedMotion = usePrefersReducedMotion()

  useLayoutEffect(() => {
    if (reducedMotion || !ref.current) return
    const element = ref.current

    const ctx = gsap.context(() => {
      gsap.fromTo(
        element,
        { opacity: 0, y },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          delay,
          ease: 'power3.out',
          scrollTrigger: { trigger: element, start: 'top 88%', once: true },
        },
      )
    }, ref)

    return () => ctx.revert()
  }, [reducedMotion, delay, y])

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  )
}
