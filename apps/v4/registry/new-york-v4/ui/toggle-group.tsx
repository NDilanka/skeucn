"use client"

import * as React from "react"
import { type VariantProps } from "class-variance-authority"
import { cn } from "cn"
import { ToggleGroup as ToggleGroupPrimitive } from "radix-ui"

import { type toggleVariants } from "@/registry/new-york-v4/ui/toggle"

export type ToggleAccent = "graphite" | "orange" | "emerald"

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
        "group/toggle-group skeu-well inline-flex w-fit items-center rounded-[10px] p-[3px] select-none data-[orientation=vertical]:flex-col data-[orientation=vertical]:items-stretch",
        spacing > 0 ? "gap-[--spacing(var(--gap))]" : "gap-1",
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
        "group/keycap skeu-press skeu-focus-halo relative inline-flex w-auto min-w-0 shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-[7px] border-0 bg-transparent font-medium whitespace-nowrap outline-none select-none focus:z-10 focus-visible:z-10 active:z-10",
        "transition-[box-shadow,transform,opacity,color] duration-[180ms] ease-[var(--skeu-ease-detent)]",
        "disabled:pointer-events-none disabled:opacity-45",
        "[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-3.5",
        resolvedSize === "sm" && "h-7 px-2.5 text-[12px]",
        resolvedSize === "default" && "h-8 px-3 text-[12.5px]",
        resolvedSize === "lg" && "h-9 px-3.5 text-[13px]",
        "text-muted-foreground hover:text-foreground",
        "data-[state=on]:skeu-surface data-[state=on]:skeu-keycap-dish data-[state=on]:text-foreground",
        className
      )}
      {...props}
    >
      {showLed && (
        <span
          aria-hidden="true"
          data-slot="toggle-group-led"
          className={cn(
            "skeu-led size-[4.5px] shrink-0 rounded-full",
            "bg-[var(--skeu-led-off-bg)] shadow-[var(--skeu-led-off-shadow)]",
            resolvedAccent === "graphite" &&
              "group-data-[state=on]/keycap:bg-foreground/80 group-data-[state=on]/keycap:shadow-none",
            resolvedAccent === "emerald" &&
              "group-data-[state=on]/keycap:skeu-led-emerald",
            resolvedAccent === "orange" &&
              "group-data-[state=on]/keycap:skeu-led-orange"
          )}
        />
      )}
      {children}
    </ToggleGroupPrimitive.Item>
  )
}

export { ToggleGroup, ToggleGroupItem }
