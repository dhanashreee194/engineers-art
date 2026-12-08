import { useState } from 'react'
import { cn } from '@/lib/cn'

export function BeforeAfter({
  before,
  after,
  beforeAlt,
  afterAlt,
  className,
}: {
  before: string
  after: string
  beforeAlt: string
  afterAlt: string
  className?: string
}) {
  const [value, setValue] = useState(55)

  return (
    <div className={cn('relative overflow-hidden rounded-md bg-muted', className)}>
      <div className="relative aspect-[4/3]">
        <img
          src={after}
          alt={afterAlt}
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div
          className="absolute inset-0 overflow-hidden"
          style={{ clipPath: `inset(0 ${100 - value}% 0 0)` }}
        >
          <img
            src={before}
            alt={beforeAlt}
            className="h-full w-full object-cover"
          />
        </div>
        <div
          className="absolute inset-y-0 w-0.5 bg-white"
          style={{ left: `${value}%` }}
          aria-hidden
        />
      </div>
      <label className="sr-only" htmlFor="before-after">
        Before and after
      </label>
      <input
        id="before-after"
        type="range"
        min={4}
        max={96}
        value={value}
        onChange={(event) => setValue(Number(event.target.value))}
        className="absolute inset-x-3 bottom-3 h-2 cursor-pointer"
      />
      <span className="pointer-events-none absolute left-3 top-3 rounded-sm bg-ink/80 px-2 py-1 text-[0.65rem] uppercase tracking-[0.12em] text-on-maroon">
        Before
      </span>
      <span className="pointer-events-none absolute right-3 top-3 rounded-sm bg-ink/80 px-2 py-1 text-[0.65rem] uppercase tracking-[0.12em] text-on-maroon">
        After
      </span>
    </div>
  )
}
