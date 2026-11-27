"use client"

import * as React from "react"
import { type VariantProps } from "class-variance-authority"
import { cn } from "cn"
import { ToggleGroup as ToggleGroupPrimitive } from "radix-ui"

import { type toggleVariants } from "@/registry/new-york-v4/ui/toggle"

type ToggleAccent = "graphite" | "orange" | "emerald"

const ToggleGroupContext = React.createContext<
  VariantProps<typeof toggleVariants> & {
    spacing?: number
    accent?: ToggleAccent
  }
>({
  size: "default",
  variant: "default",
  spacing: 0,
  accent: "graphite",
})

function ToggleGroup({
  className,
  variant = "default",
  size = "default",
  spacing = 0,
  accent = "graphite",
  children,
  ...props
}: React.ComponentProps<typeof ToggleGroupPrimitive.Root> &
  VariantProps<typeof toggleVariants> & {
    spacing?: number
    accent?: ToggleAccent
  }) {
  return (
    <ToggleGroupPrimitive.Root
      data-slot="toggle-group"
      data-variant={variant}
      data-size={size}
      data-spacing={spacing}
      data-accent={accent}
      style={{ "--gap": spacing } as React.CSSProperties}
      className={cn(
        // Silky milled Video 2 deboss-to-extrude bed cavity (borderless, zero double-border)
        "group/toggle-group inline-flex w-fit items-center rounded-[10px] border-0 p-[3px] select-none",
        spacing > 0 ? "gap-[--spacing(var(--gap))]" : "gap-1",
        "bg-gradient-to-b from-[#DFE1E6] to-[#E9EBEE]",
        "shadow-[inset_0_1.5px_3px_rgba(17,20,28,0.10),inset_0_0_0_1px_rgba(17,20,28,0.055),0_1px_0_rgba(255,255,255,0.96)]",
        "dark:from-[#0C0E12] dark:to-[#12151A]",
        "dark:shadow-[inset_0_2px_4px_rgba(0,0,0,0.78),inset_0_0_0_1px_rgba(255,255,255,0.055),0_1px_0_rgba(255,255,255,0.055)]",
        className
      )}
      {...props}
    >
      <ToggleGroupContext.Provider value={{ variant, size, spacing, accent }}>
        {children}
      </ToggleGroupContext.Provider>
    </ToggleGroupPrimitive.Root>
  )
}

function ToggleGroupItem({
  className,
  children,
  variant,
  size,
  accent: propAccent,
  showLed = false,
  ...props
}: React.ComponentProps<typeof ToggleGroupPrimitive.Item> &
  VariantProps<typeof toggleVariants> & {
    accent?: ToggleAccent
    showLed?: boolean
  }) {
  const context = React.useContext(ToggleGroupContext)
  const resolvedVariant = context.variant || variant || "default"
  const resolvedSize = context.size || size || "default"
  const resolvedAccent = propAccent ?? context.accent ?? "graphite"

  return (
    <ToggleGroupPrimitive.Item
      data-slot="toggle-group-item"
      data-variant={resolvedVariant}
      data-size={resolvedSize}
      data-spacing={context.spacing}
      data-accent={resolvedAccent}
      className={cn(
        "group/keycap relative inline-flex w-auto min-w-0 shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-[7px] border-0 bg-transparent font-medium whitespace-nowrap outline-none select-none focus:z-10 focus-visible:z-10",
        "transition-[box-shadow,transform,opacity] duration-[220ms] ease-[cubic-bezier(0.16,1,0.3,1)]",
        "focus-visible:ring-2 focus-visible:ring-foreground/25 dark:focus-visible:ring-[#45C19F]/55",
        "disabled:pointer-events-none disabled:opacity-45",
        "[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-3.5",

        // Sizes
        resolvedSize === "sm" && "h-7 px-2.5 text-[12px]",
        resolvedSize === "default" && "h-8 px-3 text-[12.5px]",
        resolvedSize === "lg" && "h-9 px-3.5 text-[13px]",

        // Unpressed: sits quietly debossed inside milled bed
        "text-[#5F626A] hover:text-foreground dark:text-[#7C8088] dark:hover:text-[#E8EBEE]",

        // Pressed / Active: single clean extruded satin keycap (zero stacked double-border)
        "data-[state=on]:bg-gradient-to-b data-[state=on]:from-[#FFFFFF] data-[state=on]:via-[#F9FAFC] data-[state=on]:to-[#F0F1F5] data-[state=on]:text-[#1A1C20]",
        "data-[state=on]:shadow-[inset_0_1px_0_rgba(255,255,255,1),inset_0_0_0_1px_rgba(17,20,28,0.055),0_1px_2px_rgba(17,20,28,0.09),0_3px_7px_-1px_rgba(17,20,28,0.065)]",
        "dark:data-[state=on]:from-[#30353C] dark:data-[state=on]:via-[#292E34] dark:data-[state=on]:to-[#23272D] dark:data-[state=on]:text-[#F4F6F8]",
        "dark:data-[state=on]:shadow-[inset_0_1px_0_rgba(255,255,255,0.14),inset_0_0_0_1px_rgba(255,255,255,0.07),0_2px_6px_rgba(0,0,0,0.48)]",
        className
      )}
      {...props}
    >
      {showLed && (
        <span
          aria-hidden="true"
          className={cn(
            "size-[4px] shrink-0 rounded-full",
            "bg-foreground/20 dark:bg-white/20",
            resolvedAccent === "graphite" &&
              "group-data-[state=on]/keycap:bg-foreground/75",
            resolvedAccent === "emerald" &&
              "group-data-[state=on]/keycap:bg-[#45C19F] group-data-[state=on]/keycap:shadow-[0_0_4px_rgba(69,193,159,0.55)]",
            resolvedAccent === "orange" &&
              "group-data-[state=on]/keycap:bg-[#E24608]"
          )}
        />
      )}
      {children}
    </ToggleGroupPrimitive.Item>
  )
}

export { ToggleGroup, ToggleGroupItem }
