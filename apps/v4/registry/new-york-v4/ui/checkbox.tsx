"use client"

import * as React from "react"
import { cn } from "cn"
import { CheckIcon } from "lucide-react"
import { Checkbox as CheckboxPrimitive } from "radix-ui"

function Checkbox({
  className,
  ...props
}: React.ComponentProps<typeof CheckboxPrimitive.Root>) {
  return (
    <CheckboxPrimitive.Root
      data-slot="checkbox"
      className={cn(
        "peer group/checkbox skeu-well skeu-focus-halo relative inline-flex size-[17px] shrink-0 cursor-pointer items-center justify-center rounded-[5px] outline-none select-none",
        "transition-[box-shadow,transform,border-color] duration-150 ease-[var(--skeu-ease-detent)]",
        "dark:border-white/[0.13] dark:shadow-[inset_0_2px_4px_rgba(0,0,0,0.92),0_1px_0_rgba(255,255,255,0.08)]",
        // Checked & indeterminate: anodized mechanical plunger rises flush
        "data-[state=checked]:skeu-keycap-primary data-[state=indeterminate]:skeu-keycap-primary",
        // Invalid cavity tint (Light & Dark)
        "aria-invalid:skeu-well-invalid",
        "disabled:cursor-not-allowed disabled:opacity-45",
        className
      )}
      {...props}
    >
      <CheckboxPrimitive.Indicator
        data-slot="checkbox-indicator"
        className="skeu-detent-pop grid place-content-center text-current"
      >
        <CheckIcon className="size-3 stroke-[2.75] group-data-[state=indeterminate]/checkbox:hidden" />
        <span
          aria-hidden="true"
          className="hidden h-[2px] w-2 rounded-full bg-current group-data-[state=indeterminate]/checkbox:block"
        />
      </CheckboxPrimitive.Indicator>
    </CheckboxPrimitive.Root>
  )
}

export { Checkbox }
