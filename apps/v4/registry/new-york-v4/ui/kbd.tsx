import * as React from "react"
import { cn } from "cn"

function Kbd({ className, ...props }: React.ComponentProps<"kbd">) {
  return (
    <kbd
      data-slot="kbd"
      className={cn(
        "skeu-kbd skeu-keycap-dish pointer-events-none inline-flex h-5.5 w-fit min-w-5.5 items-center justify-center gap-1 rounded-[5px] px-1.5 pb-[1px] font-mono text-[11px] font-medium tracking-[0.01em] select-none",
        "[&_svg:not([class*='size-'])]:size-3",
        // Clean inverted keycap inside tooltips (preserves 3D skirt)
        "[[data-slot=tooltip-content]_&]:bg-white/15 [[data-slot=tooltip-content]_&]:bg-none [[data-slot=tooltip-content]_&]:text-inherit [[data-slot=tooltip-content]_&]:shadow-[inset_0_-1px_0_rgba(0,0,0,0.35),inset_0_0_0_1px_rgba(255,255,255,0.16)] dark:[[data-slot=tooltip-content]_&]:bg-black/12 dark:[[data-slot=tooltip-content]_&]:shadow-[inset_0_-1px_0_rgba(0,0,0,0.22),inset_0_0_0_1px_rgba(0,0,0,0.14)]",
        className
      )}
      {...props}
    />
  )
}

function KbdGroup({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <kbd
      data-slot="kbd-group"
      className={cn("inline-flex items-center gap-1", className)}
      {...props}
    />
  )
}

export { Kbd, KbdGroup }
