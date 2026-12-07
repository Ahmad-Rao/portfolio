import { cn } from '@/lib/utils'

/** Small crimson hanko-style seal used as the personal mark. */
export default function Seal({ className }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        'inline-flex h-8 w-8 rotate-3 items-center justify-center rounded-[4px] border border-crimson/70 bg-crimson/15 font-display text-sm leading-none text-desert-red',
        className,
      )}
    >
      砂
    </span>
  )
}
