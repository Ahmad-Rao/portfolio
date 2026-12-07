import gsap from 'gsap'

/**
 * The cinematic opening timeline: vortex, name reveal, tagline, fade out.
 * Returns the timeline so the caller can kill it on unmount or skip.
 */
export function playIntro(root: HTMLElement, onComplete: () => void): gsap.core.Timeline {
  const timeline = gsap.timeline({
    defaults: { ease: 'power2.out' },
    onComplete,
  })

  timeline
    .fromTo(
      root.querySelectorAll('[data-intro-vortex]'),
      { scale: 0.4, opacity: 0 },
      { scale: 1, opacity: 1, duration: 1.1, stagger: 0.12 },
    )
    .fromTo(
      root.querySelectorAll('[data-intro-letter]'),
      { yPercent: 120, opacity: 0 },
      { yPercent: 0, opacity: 1, stagger: 0.045, duration: 0.8 },
      '-=0.55',
    )
    .fromTo(
      root.querySelector('[data-intro-tagline]'),
      { opacity: 0, y: 12 },
      { opacity: 1, y: 0, duration: 0.6 },
      '-=0.35',
    )
    .to(root, { opacity: 0, duration: 0.7, delay: 0.45, ease: 'power2.inOut' })

  return timeline
}
