"use client"

import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"
import { Toggle as TogglePrimitive } from "radix-ui"

const toggleVariants = cva(
  [
    "skeu-press inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-[8px] text-[0.8125rem] font-medium tracking-[-0.01em] whitespace-nowrap outline-none select-none",
    "transition-[box-shadow,transform,opacity,color,background-color] duration-[180ms] ease-[cubic-bezier(0.16,1,0.3,1)]",
    "focus-visible:ring-2 focus-visible:ring-foreground/25 focus-visible:ring-offset-2 focus-visible:ring-offset-background dark:focus-visible:ring-[#45C19F]/55",
    "disabled:pointer-events-none disabled:opacity-45",
    "aria-invalid:ring-2 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/30",
    "[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
    // Extruded satin keycap when pressed (borderless, zero double-outline)
    "data-[state=on]:border-0 data-[state=on]:bg-gradient-to-b data-[state=on]:from-[#FFFFFF] data-[state=on]:via-[#F9FAFC] data-[state=on]:to-[#F0F1F5] data-[state=on]:text-[#1A1C20]",
    "data-[state=on]:shadow-[inset_0_1px_0_rgba(255,255,255,1),inset_0_0_0_1px_rgba(17,20,28,0.075),0_1px_2px_rgba(17,20,28,0.09),0_3px_7px_-1px_rgba(17,20,28,0.065)]",
    "dark:data-[state=on]:from-[#30353C] dark:data-[state=on]:via-[#292E34] dark:data-[state=on]:to-[#23272D] dark:data-[state=on]:text-[#F4F6F8]",
    "dark:data-[state=on]:shadow-[inset_0_1px_0_rgba(255,255,255,0.14),inset_0_0_0_1px_rgba(255,255,255,0.075),0_2px_6px_rgba(0,0,0,0.48)]",
  ].join(" "),
  {
    variants: {
      variant: {
        default: [
          "border-0 bg-transparent text-foreground/70 shadow-none",
          "hover:bg-black/[0.04] hover:text-foreground",
          "dark:hover:bg-white/[0.05] dark:hover:text-[#EEF2F5]",
        ].join(" "),
        outline: [
          "border border-black/[0.09] bg-black/[0.015] text-foreground/80",
          "shadow-[inset_0_1px_2px_rgba(17,20,28,0.045),0_1px_0_rgba(255,255,255,0.92)]",
          "hover:border-black/[0.15] hover:bg-black/[0.03] hover:text-foreground",
          "dark:border-white/[0.09] dark:bg-white/[0.02]",
          "dark:shadow-[inset_0_1px_2px_rgba(0,0,0,0.42),0_1px_0_rgba(255,255,255,0.045)]",
          "dark:hover:border-white/[0.15] dark:hover:bg-white/[0.04] dark:hover:text-[#F2F5F7]",
        ].join(" "),
      },
      size: {
        default: "h-9 min-w-9 px-2.5",
        sm: "h-8 min-w-8 rounded-[7px] px-2 text-xs",
        lg: "h-10 min-w-10 rounded-[9px] px-3 text-sm",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

function Toggle({
  className,
  variant,
  size,
  ...props
}: React.ComponentProps<typeof TogglePrimitive.Root> &
  VariantProps<typeof toggleVariants>) {
  return (
    <TogglePrimitive.Root
      data-slot="toggle"
      className={cn(toggleVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Toggle, toggleVariants }
