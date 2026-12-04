"use client"

import * as React from "react"
import { type VariantProps } from "class-variance-authority"
import { cn } from "cn"
import {
  ToggleButtonGroup as ToggleGroupPrimitive,
  ToggleButton as TogglePrimitive,
  type ToggleButtonGroupProps,
  type ToggleButtonProps,
} from "react-aria-components"

import { toggleVariants } from "@/registry/bases/aria/ui/toggle"

export type ToggleAccent = "graphite" | "orange" | "emerald"

const ToggleGroupContext = React.createContext<
  VariantProps<typeof toggleVariants> & {
    spacing?: number
    orientation?: "horizontal" | "vertical"
    accent?: ToggleAccent
  }
>({
  size: "default",
  variant: "default",
  spacing: 2,
  orientation: "horizontal",
  accent: "graphite",
})

function ToggleGroup({
  className,
  variant,
  size,
  spacing = 2,
  orientation = "horizontal",
  accent = "graphite",
  children,
  ...props
}: Omit<ToggleButtonGroupProps, "children"> &
  VariantProps<typeof toggleVariants> & {
    spacing?: number
    orientation?: "horizontal" | "vertical"
    accent?: ToggleAccent
    children?: React.ReactNode
  }) {
  return (
    <ToggleGroupPrimitive
      data-slot="toggle-group"
      data-variant={variant}
      data-size={size}
      data-spacing={spacing}
      data-accent={accent}
      orientation={orientation}
      style={
        { "--gap": `calc(var(--spacing) * ${spacing})` } as React.CSSProperties
      }
      className={cn(
        "cn-toggle-group group/toggle-group flex w-fit flex-row items-center gap-(--gap) data-vertical:flex-col data-vertical:items-stretch",
        className
      )}
      {...props}
    >
      <ToggleGroupContext.Provider
        value={{ variant, size, spacing, orientation, accent }}
      >
        {children}
      </ToggleGroupContext.Provider>
    </ToggleGroupPrimitive>
  )
}

function ToggleGroupItem({
  className,
  children,
  variant = "default",
  size = "default",
  accent: propAccent,
  showLed = false,
  ...props
}: ToggleButtonProps &
  VariantProps<typeof toggleVariants> & {
    accent?: ToggleAccent
    showLed?: boolean
  }) {
  const context = React.useContext(ToggleGroupContext)
  const resolvedVariant = context.variant || variant
  const resolvedSize = context.size || size
  const resolvedAccent = propAccent ?? context.accent ?? "graphite"

  const ledIndicator = showLed ? (
    <span
      aria-hidden="true"
      data-slot="toggle-group-led"
      className={cn(
        "skeu-led size-[4.5px] shrink-0 rounded-full bg-[var(--skeu-led-off-bg)] shadow-[var(--skeu-led-off-shadow)]",
        resolvedAccent === "graphite" &&
          "group-data-selected/keycap:bg-foreground/80 group-data-selected/keycap:shadow-none",
        resolvedAccent === "emerald" &&
          "group-data-selected/keycap:skeu-led-emerald",
        resolvedAccent === "orange" &&
          "group-data-selected/keycap:skeu-led-orange"
      )}
    />
  ) : null

  return (
    <TogglePrimitive
      data-slot="toggle-group-item"
      data-variant={resolvedVariant}
      data-size={resolvedSize}
      data-spacing={context.spacing}
      data-accent={resolvedAccent}
      className={cn(
        "cn-toggle-group-item group/keycap shrink-0 focus:z-10 focus-visible:z-10 active:z-10",
        toggleVariants({
          variant: resolvedVariant,
          size: resolvedSize,
        }),
        className
      )}
      {...props}
    >
      {typeof children === "function"
        ? (renderProps) => (
            <>
              {ledIndicator}
              {children(renderProps)}
            </>
          )
        : showLed
          ? (
              <>
                {ledIndicator}
                {children}
              </>
            )
          : children}
    </TogglePrimitive>
  )
}

export { ToggleGroup, ToggleGroupItem }
