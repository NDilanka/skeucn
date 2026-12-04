import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"
import { Slot } from "radix-ui"

export type ButtonLedState =
  | "emerald"
  | "orange"
  | "amber"
  | "red"
  | "warm"
  | "off"

export type TactileLedState = ButtonLedState

const buttonVariants = cva(
  "cn-button group/button inline-flex shrink-0 items-center justify-center whitespace-nowrap outline-none select-none disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "cn-button-variant-default",
        accent: "cn-button-variant-accent",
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

  const ledIndicator = led ? (
    <span
      aria-hidden="true"
      data-slot="button-led"
      data-led={led}
      className="skeu-led"
    />
  ) : null

  const content =
    asChild && led && React.isValidElement<{ children?: React.ReactNode }>(children)
      ? React.cloneElement(children, undefined, (
          <>
            {ledIndicator}
            {children.props.children}
          </>
        ))
      : asChild
        ? children
        : led
          ? (
              <>
                {ledIndicator}
                {children}
              </>
            )
          : children

  return (
    <Comp
      data-slot="button"
      data-variant={variant}
      data-size={size}
      data-led={led}
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    >
      {content}
    </Comp>
  )
}

export { Button, buttonVariants }
