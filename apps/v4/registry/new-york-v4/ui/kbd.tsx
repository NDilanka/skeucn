import * as React from "react"
import { cn } from "cn"

function Kbd({ className, ...props }: React.ComponentProps<"kbd">) {
  return (
    <kbd
      data-slot="kbd"
      className={cn(
        "pointer-events-none inline-flex h-[21px] w-fit min-w-[21px] items-center justify-center gap-1 rounded-[5px] border-0 px-1.5 font-mono text-[11px] font-medium tracking-[0.01em] select-none",
        // Physical satin porcelain mini keycap (Light)
        "bg-gradient-to-b from-[#FFFFFF] via-[#F7F8FA] to-[#EBEEF2] text-[#353840]",
        "shadow-[inset_0_1px_0_rgba(255,255,255,1),inset_0_-1px_0_rgba(17,20,28,0.09),inset_0_0_0_1px_rgba(17,20,28,0.095),0_1px_1.5px_rgba(17,20,28,0.09)]",
        // Physical anodized graphite mini keycap (Dark)
        "dark:from-[#32373F] dark:via-[#292E35] dark:to-[#21252B] dark:text-[#D7DCE2]",
        "dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.14),inset_0_-1px_0_rgba(0,0,0,0.44),inset_0_0_0_1px_rgba(255,255,255,0.075),0_1.5px_2px_rgba(0,0,0,0.48)]",
        "[&_svg:not([class*='size-'])]:size-3",
        // Clean inverted keycap inside tooltips
        "[[data-slot=tooltip-content]_&]:bg-white/15 [[data-slot=tooltip-content]_&]:bg-none [[data-slot=tooltip-content]_&]:text-inherit [[data-slot=tooltip-content]_&]:shadow-[inset_0_0_0_1px_rgba(255,255,255,0.16)] dark:[[data-slot=tooltip-content]_&]:bg-black/10 dark:[[data-slot=tooltip-content]_&]:shadow-[inset_0_0_0_1px_rgba(0,0,0,0.14)]",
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
