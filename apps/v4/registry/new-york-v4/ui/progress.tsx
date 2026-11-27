"use client"

import * as React from "react"
import { cn } from "cn"
import { Progress as ProgressPrimitive } from "radix-ui"

function Progress({
  className,
  value,
  ...props
}: React.ComponentProps<typeof ProgressPrimitive.Root>) {
  return (
    <ProgressPrimitive.Root
      data-slot="progress"
      className={cn(
        "relative h-1.5 w-full overflow-hidden rounded-full border-0",
        "bg-gradient-to-b from-[#CACBCE] to-[#D8D9DD]",
        "shadow-[inset_0_1.5px_2.5px_rgba(17,20,28,0.16),inset_0_0_0_1px_rgba(17,20,28,0.06),0_1px_0_rgba(255,255,255,0.92)]",
        "dark:from-[#0C0E12] dark:to-[#13161C]",
        "dark:shadow-[inset_0_1.5px_3px_rgba(0,0,0,0.88),inset_0_0_0_1px_rgba(255,255,255,0.055),0_1px_0_rgba(255,255,255,0.05)]",
        className
      )}
      {...props}
    >
      <ProgressPrimitive.Indicator
        data-slot="progress-indicator"
        className={cn(
          "h-full w-full flex-1 rounded-full transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
          "bg-gradient-to-b from-[#3A3D45] to-[#23262C] shadow-[inset_0_1px_0_rgba(255,255,255,0.22)]",
          "dark:from-[#E5E9EF] dark:to-[#C5CCD6] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.92)]"
        )}
        style={{ transform: `translateX(-${100 - (value || 0)}%)` }}
      />
    </ProgressPrimitive.Root>
  )
}

export { Progress }
