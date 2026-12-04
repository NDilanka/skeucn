"use client"

import * as React from "react"
import { cn } from "cn"
import { RadioGroup as RadioGroupPrimitive } from "radix-ui"

function RadioGroup({
  className,
  ...props
}: React.ComponentProps<typeof RadioGroupPrimitive.Root>) {
  return (
    <RadioGroupPrimitive.Root
      data-slot="radio-group"
      className={cn("grid gap-3", className)}
      {...props}
    />
  )
}

function RadioGroupItem({
  className,
  ...props
}: React.ComponentProps<typeof RadioGroupPrimitive.Item>) {
  return (
    <RadioGroupPrimitive.Item
      data-slot="radio-group-item"
      className={cn(
        "peer skeu-well skeu-focus-halo relative aspect-square size-[17px] shrink-0 cursor-pointer rounded-full outline-none select-none",
        "transition-[box-shadow,border-color,transform] duration-150 ease-[var(--skeu-ease-detent)]",
        // Unmistakable milled circular socket rim in Dark mode
        "dark:border-white/[0.14] dark:shadow-[inset_0_2px_4px_rgba(0,0,0,0.92),0_1px_0_rgba(255,255,255,0.09)]",
        // Checked: anodized machined cap
        "data-[state=checked]:skeu-keycap-primary",
        // Invalid cavity tint
        "aria-invalid:skeu-well-invalid",
        "disabled:cursor-not-allowed disabled:opacity-45",
        className
      )}
      {...props}
    >
      <RadioGroupPrimitive.Indicator
        data-slot="radio-group-indicator"
        className="relative flex size-full items-center justify-center"
      >
        <span className="skeu-detent-pop size-[6px] rounded-full bg-[radial-gradient(circle_at_35%_30%,#FFFFFF_0%,#E8ECF2_65%,#C4CAD4_100%)] shadow-[0_1px_2px_rgba(0,0,0,0.45)] dark:bg-[radial-gradient(circle_at_35%_30%,#343A43_0%,#14161A_70%,#090A0D_100%)] dark:shadow-[inset_0_0.5px_0.5px_rgba(255,255,255,0.22),0_0.5px_1px_rgba(255,255,255,0.65)]" />
      </RadioGroupPrimitive.Indicator>
    </RadioGroupPrimitive.Item>
  )
}

export { RadioGroup, RadioGroupItem }
