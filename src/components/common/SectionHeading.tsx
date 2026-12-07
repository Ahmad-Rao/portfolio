import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

interface SectionHeadingProps {
  index: string
  label: string
  japanese: string
  title: ReactNode
  description?: string
  align?: 'left' | 'center'
  className?: string
}

export default function SectionHeading({
  index,
  label,
  japanese,
  title,
  description,
  align = 'left',
  className,
}: SectionHeadingProps) {
  return (
    <header
      className={cn(
        'max-w-3xl',
        align === 'center' && 'mx-auto text-center',
        className,
      )}
    >
      <div
        className={cn(
          'flex items-center gap-3 text-sage-gold/80 md:gap-4',
          align === 'center' && 'justify-center',
        )}
      >
        <span className="h-px w-8 bg-sage-gold/40 md:w-10" aria-hidden="true" />
        <span className="eyebrow">{index}</span>
        <span className="eyebrow text-ivory/50">{label}</span>
        <span className="font-display text-sm tracking-[0.3em] text-sage-gold/50" aria-hidden="true">
          {japanese}
        </span>
      </div>

      <h2 className="mt-6 font-display text-4xl leading-[1.05] text-ivory md:mt-8 md:text-6xl">
        {title}
      </h2>

      {description ? (
        <p
          className={cn(
            'mt-5 max-w-2xl text-sm leading-relaxed text-ivory/55 md:mt-6 md:text-base',
            align === 'center' && 'mx-auto',
          )}
        >
          {description}
        </p>
      ) : null}
    </header>
  )
}
