"use client"

import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"
import { Toggle as TogglePrimitive } from "radix-ui"

const toggleVariants = cva(
  [
    "group/toggle skeu-press skeu-focus-halo relative inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-[8px] text-[0.8125rem] font-medium tracking-[-0.01em] whitespace-nowrap outline-none select-none",
    "transition-[box-shadow,transform,opacity,color,border-color] duration-[180ms] ease-[var(--skeu-ease-detent)]",
    "disabled:pointer-events-none disabled:opacity-45",
    "aria-invalid:ring-2 aria-invalid:ring-destructive/25 dark:aria-invalid:ring-destructive/35",
    "[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
    // Latched machined satin keycap when pressed
    "data-[state=on]:skeu-surface data-[state=on]:skeu-keycap-dish data-[state=on]:text-foreground",
  ].join(" "),
  {
    variants: {
      variant: {
        default: [
          "border-0 bg-transparent text-muted-foreground shadow-none",
          "hover:bg-black/[0.045] hover:text-foreground",
          "dark:hover:bg-white/[0.055] dark:hover:text-foreground",
        ].join(" "),
        outline: [
          "border border-black/[0.10] bg-black/[0.015] text-foreground/85",
          "shadow-[inset_0_1.5px_2px_rgba(17,22,32,0.055),0_1px_0_rgba(255,255,255,0.94)]",
          "hover:border-black/[0.16] hover:bg-black/[0.03] hover:text-foreground",
          "dark:border-white/[0.10] dark:bg-white/[0.02]",
          "dark:shadow-[inset_0_1.5px_2.5px_rgba(0,0,0,0.46),0_1px_0_rgba(255,255,255,0.055)]",
          "dark:hover:border-white/[0.16] dark:hover:bg-white/[0.045] dark:hover:text-foreground",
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
