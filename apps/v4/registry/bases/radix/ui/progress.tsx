"use client"

import * as React from "react"
import { cn } from "cn"
import { Progress as ProgressPrimitive } from "radix-ui"

export type ProgressAccent = "graphite" | "emerald" | "orange"

export interface ProgressProps
  extends React.ComponentProps<typeof ProgressPrimitive.Root> {
  accent?: ProgressAccent
}

function Progress({
  className,
  value,
  accent = "graphite",
  ...props
}: ProgressProps) {
  return (
    <ProgressPrimitive.Root
      data-slot="progress"
      data-accent={accent}
      className={cn(
        "cn-progress relative flex w-full items-center overflow-x-hidden",
        className
      )}
      {...props}
    >
      <ProgressPrimitive.Indicator
        data-slot="progress-indicator"
        data-accent={accent}
        className="cn-progress-indicator size-full flex-1 transition-transform duration-300 ease-[var(--skeu-ease-detent)]"
        style={{ transform: `translateX(-${100 - (value || 0)}%)` }}
      />
      <span
        aria-hidden="true"
        data-slot="progress-ticks"
        className="cn-progress-ticks pointer-events-none absolute inset-0 rounded-full"
      />
    </ProgressPrimitive.Root>
  )
}

export { Progress }
