import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"
import { Slot } from "radix-ui"

export type ButtonLedState = "emerald" | "orange" | "off"

const buttonVariants = cva(
  "cn-button skeu-press group/button inline-flex shrink-0 items-center justify-center whitespace-nowrap outline-none select-none disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "cn-button-variant-default",
        accent:
          "cn-button-variant-accent border-0 bg-gradient-to-b from-[#F35D1C] via-[#E24609] to-[#CC3604] text-white shadow-[inset_0_1px_0.5px_rgba(255,226,204,0.46),inset_0_-1.5px_1px_rgba(110,22,0,0.34),inset_0_0_0_1px_rgba(130,28,0,0.18),0_1px_2px_rgba(18,16,14,0.20),0_4px_10px_-2px_rgba(18,16,14,0.18)] hover:from-[#F86726] hover:via-[#EB4E0E] hover:to-[#D53C06] active:shadow-[inset_0_2px_4px_rgba(88,16,0,0.44),inset_0_-1px_0_rgba(255,220,195,0.16),inset_0_0_0_1px_rgba(115,24,0,0.26),0_0.5px_1px_rgba(18,16,14,0.14)] dark:shadow-[inset_0_1px_0.5px_rgba(255,226,204,0.42),inset_0_-1.5px_1px_rgba(92,16,0,0.44),inset_0_0_0_1px_rgba(120,24,0,0.24),0_1px_2.5px_rgba(0,0,0,0.52),0_5px_12px_-2px_rgba(0,0,0,0.48)] dark:active:shadow-[inset_0_2px_4.5px_rgba(72,12,0,0.58),inset_0_0_0_1px_rgba(100,20,0,0.30),0_0.5px_1.5px_rgba(0,0,0,0.42)]",
        outline: "cn-button-variant-outline",
        secondary: "cn-button-variant-secondary",
        ghost: "cn-button-variant-ghost",
        destructive: "cn-button-variant-destructive",
        link: "cn-button-variant-link",
      },
      size: {
        default: "cn-button-size-default",
        xs: "cn-button-size-xs",
        sm: "cn-button-size-sm",
        lg: "cn-button-size-lg",
        icon: "cn-button-size-icon",
        "icon-xs": "cn-button-size-icon-xs",
        "icon-sm": "cn-button-size-icon-sm",
        "icon-lg": "cn-button-size-icon-lg",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

function Button({
  className,
  variant = "default",
  size = "default",
  asChild = false,
  led,
  children,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean
    led?: ButtonLedState
  }) {
  const Comp = asChild ? Slot.Root : "button"

  return (
    <Comp
      data-slot="button"
      data-variant={variant}
      data-size={size}
      data-led={led}
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    >
      {asChild ? (
        children
      ) : (
        <>
          {led ? (
            <span
              aria-hidden="true"
              data-slot="button-led"
              data-led={led}
              className={cn("skeu-led size-[5px]", `skeu-led-${led}`)}
            />
          ) : null}
          {children}
        </>
      )}
    </Comp>
  )
}

export { Button, buttonVariants }
