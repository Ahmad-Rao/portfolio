import { lazy, Suspense, useLayoutEffect, useRef, useState } from 'react'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { gsap } from '@/animations/scroll'
import { supportsWebGL } from '@/lib/webgl'
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion'
import HeroFallback from './HeroFallback'

const DesertCanvas = lazy(() => import('@/scenes/DesertCanvas'))

interface HeroProps {
  introComplete: boolean
  reducedMotion: boolean
}

export default function Hero({ introComplete, reducedMotion }: HeroProps) {
  const rootRef = useRef<HTMLElement>(null)
  const [webglSupported] = useState(supportsWebGL)
  const prefersReducedMotion = usePrefersReducedMotion()

  const motionReduced = reducedMotion || prefersReducedMotion
  const canRender3D = webglSupported

  useLayoutEffect(() => {
    if (!introComplete || reducedMotion || !rootRef.current) return

    const ctx = gsap.context(() => {
      gsap.from('[data-hero-reveal]', {
        y: 40,
        opacity: 0,
        duration: 1.1,
        stagger: 0.12,
        ease: 'power3.out',
        delay: 0.1,
      })
    }, rootRef)

    return () => ctx.revert()
  }, [introComplete, reducedMotion])

  return (
    <section
      id="home"
      ref={rootRef}
      className="relative flex min-h-[100svh] items-end overflow-hidden pb-16 pt-32 md:items-center md:pb-24"
    >
      <div className="absolute inset-0" aria-hidden="true">
        {canRender3D ? (
          <Suspense fallback={<HeroFallback />}>
            <DesertCanvas reducedMotion={motionReduced} />
          </Suspense>
        ) : (
          <HeroFallback />
        )}
        <div className="hero-vignette absolute inset-0" />
      </div>

      <div className="section-shell relative z-10 w-full">
        <div className="grid items-end gap-10 md:grid-cols-[1fr_auto]">
          <div>
            <p data-hero-reveal className="eyebrow flex items-center gap-3">
              <span className="h-px w-10 bg-sage-gold/50" aria-hidden="true" />
              Portfolio · {new Date().getFullYear()}
            </p>

            <h1 className="mt-6 font-display text-[clamp(3.8rem,13vw,11rem)] font-medium leading-[0.82] tracking-[-0.02em]">
              <span data-hero-reveal className="block text-ivory">
                Mohd
              </span>
              <span data-hero-reveal className="block italic text-sage-gold/90 md:pl-[0.35em]">
                Ahmad
              </span>
            </h1>

            <p
              data-hero-reveal
              className="mt-8 max-w-md font-display text-xl italic text-ivory/70 md:text-2xl"
            >
              The Sand &amp; Sage Experience
            </p>

            <p
              data-hero-reveal
              className="mt-4 max-w-md text-[10px] uppercase leading-relaxed tracking-[0.3em] text-ivory/45 md:text-[11px]"
            >
              Built through discipline. Shaped by creativity.
            </p>

            <div data-hero-reveal className="mt-10 flex flex-wrap items-center gap-4">
              <a href="#about" className="btn-primary">
                Explore my world
                <ArrowDown className="h-3.5 w-3.5" />
              </a>
              <a href="#projects" className="btn-ghost">
                View my missions
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          <div className="hidden items-center gap-4 md:flex" aria-hidden="true">
            <span className="vertical-jp font-display text-sm tracking-[0.5em] text-ivory/25">
              砂と賢者
            </span>
            <span className="h-28 w-px bg-gradient-to-b from-transparent via-ivory/20 to-transparent" />
          </div>
        </div>

        <div className="mt-16 flex items-center gap-4 text-[10px] uppercase tracking-[0.3em] text-ivory/30 md:mt-20">
          <span>Scroll to enter</span>
          <span className="h-px max-w-24 flex-1 bg-ivory/15" aria-hidden="true" />
        </div>
      </div>
    </section>
  )
}
