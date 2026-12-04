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
        "skeu-slot skeu-vu-ticks relative h-2 w-full overflow-hidden rounded-full border-0",
        "dark:shadow-[inset_0_2px_3.5px_rgba(0,0,0,0.96),inset_0_0_0_0.5px_rgba(255,255,255,0.10),0_1px_0_rgba(255,255,255,0.08)]",
        className
      )}
      {...props}
    >
      <ProgressPrimitive.Indicator
        data-slot="progress-indicator"
        className={cn(
          "h-full w-full flex-1 rounded-full transition-transform duration-300 ease-[var(--skeu-ease-detent)]",
          accent === "graphite" && [
            "bg-gradient-to-b from-[#3E434D] via-[#2C3038] to-[#1E2127]",
            "shadow-[inset_0_1px_0_rgba(255,255,255,0.34),0_0_8px_rgba(39,42,48,0.28)]",
            "dark:from-[#5BD4B2] dark:via-[#45C19F] dark:to-[#298E72]",
            "dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.52),0_0_10px_rgba(69,193,159,0.48)]",
          ],
          accent === "emerald" && [
            "bg-gradient-to-b from-[#39C69B] via-[#269E79] to-[#1B7A5D]",
            "shadow-[inset_0_1px_0_rgba(255,255,255,0.48),0_0_10px_rgba(47,184,142,0.45)]",
            "dark:from-[#5BD4B2] dark:via-[#45C19F] dark:to-[#298E72]",
            "dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.52),0_0_10px_rgba(69,193,159,0.52)]",
          ],
          accent === "orange" && [
            "bg-gradient-to-b from-[#F56120] via-[#E24608] to-[#B83003]",
            "shadow-[inset_0_1px_0_rgba(255,232,214,0.52),0_0_10px_rgba(226,70,8,0.45)]",
          ]
        )}
        style={{ transform: `translateX(-${100 - (value || 0)}%)` }}
      />
      {/* Optical glass-tube specular meniscus & etched VU tick reticle overlay */}
      <span
        aria-hidden="true"
        data-slot="progress-ticks"
        className="pointer-events-none absolute inset-0 rounded-full bg-[repeating-linear-gradient(90deg,transparent_0_11px,var(--skeu-vu-tick-color)_11px_12px)] shadow-[inset_0_1px_1px_rgba(255,255,255,0.28),inset_0_-1px_1px_rgba(0,0,0,0.12)] dark:shadow-[inset_0_1px_1px_rgba(255,255,255,0.12),inset_0_-1px_1px_rgba(0,0,0,0.42)]"
      />
    </ProgressPrimitive.Root>
  )
}

export { Progress }
