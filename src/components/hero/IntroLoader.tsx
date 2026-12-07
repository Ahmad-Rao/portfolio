import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { playIntro } from '@/animations/intro'

interface IntroLoaderProps {
  reducedMotion: boolean
  onComplete: () => void
}

const STORAGE_KEY = 'sand-sage-intro-seen'

/**
 * Cinematic opening overlay: sand vortex, name reveal, tagline.
 * Shows once per browser session, always skippable, and never blocks reduced-motion users.
 */
export default function IntroLoader({ reducedMotion, onComplete }: IntroLoaderProps) {
  const rootRef = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return false
    if (window.sessionStorage.getItem(STORAGE_KEY) === '1') return false
    return !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  })

  const finish = useCallback(() => {
    window.sessionStorage.setItem(STORAGE_KEY, '1')
    setVisible(false)
  }, [])

  useEffect(() => {
    if (!visible) onComplete()
  }, [visible, onComplete])

  useEffect(() => {
    if (!visible) return
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = ''
    }
  }, [visible])

  useEffect(() => {
    if (reducedMotion) finish()
  }, [reducedMotion, finish])

  useEffect(() => {
    if (!visible) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') finish()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [visible, finish])

  useLayoutEffect(() => {
    if (!visible || reducedMotion || !rootRef.current) return
    const timeline = playIntro(rootRef.current, finish)
    return () => {
      timeline.kill()
    }
  }, [visible, reducedMotion, finish])

  if (!visible) return null

  return (
    <div
      ref={rootRef}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-obsidian"
      role="dialog"
      aria-modal="true"
      aria-label="Introduction"
    >
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center" aria-hidden="true">
        <div
          data-intro-vortex
          className="absolute h-[70vmin] w-[70vmin] rounded-full border border-crimson/25"
        />
        <div
          data-intro-vortex
          className="absolute h-[50vmin] w-[50vmin] rounded-full border border-sage-gold/15"
        />
        <div
          data-intro-vortex
          className="absolute h-[38vmin] w-[38vmin] rounded-full bg-[radial-gradient(circle,rgba(168,68,57,0.35),transparent_65%)] blur-2xl"
        />
      </div>

      <div className="relative z-10 px-6 text-center">
        <p className="eyebrow mb-6">A personal universe</p>
        <h1 className="overflow-hidden font-display text-5xl tracking-[0.06em] text-ivory md:text-7xl">
          {'MOHD AHMAD'.split('').map((letter, index) => (
            <span key={`${letter}-${index}`} data-intro-letter className="inline-block">
              {letter === ' ' ? '\u00A0' : letter}
            </span>
          ))}
        </h1>
        <p
          data-intro-tagline
          className="mt-6 text-[10px] uppercase tracking-widest2 text-sage-gold/80 md:text-[11px]"
        >
          The Sand &amp; Sage Experience
        </p>
      </div>

      <button
        type="button"
        onClick={finish}
        className="absolute bottom-8 right-6 z-20 inline-flex items-center gap-2 rounded-full border border-ivory/15 px-5 py-2.5 text-[10px] uppercase tracking-[0.25em] text-ivory/50 transition-colors hover:border-sage-gold/50 hover:text-sage-gold md:bottom-10 md:right-10"
      >
        Skip intro
        <ArrowRight className="h-3.5 w-3.5" />
      </button>
    </div>
  )
}
