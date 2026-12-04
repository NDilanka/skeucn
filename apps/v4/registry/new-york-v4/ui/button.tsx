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
  "group/button skeu-press skeu-focus-halo relative inline-flex shrink-0 cursor-pointer items-center justify-center rounded-[8px] text-[0.8125rem] font-medium tracking-[-0.01em] whitespace-nowrap outline-none select-none disabled:pointer-events-none disabled:opacity-45 aria-invalid:ring-2 aria-invalid:ring-destructive/25 dark:aria-invalid:ring-destructive/35 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default: "skeu-keycap-primary skeu-keycap-dish",
        accent: "skeu-keycap-accent skeu-keycap-dish",
        secondary:
          "skeu-surface skeu-keycap-dish text-secondary-foreground hover:skeu-surface-hover active:skeu-surface-active",
        outline: [
          "border border-black/[0.11] bg-gradient-to-b from-[#FAFBFD] via-[#F2F4F8] to-[#E8EBF0] text-foreground",
          "shadow-[inset_0_1px_0_rgba(255,255,255,0.96),inset_0_-1px_0_rgba(17,22,32,0.06),0_1px_2px_rgba(17,22,32,0.06)]",
          "hover:border-black/[0.18] hover:from-[#FFFFFF] hover:to-[#ECEFF4] hover:text-foreground",
          "active:from-[#E6E9EF] active:to-[#ECEFF4] active:shadow-[inset_0_2px_3.5px_rgba(17,22,32,0.12)]",
          "aria-expanded:border-black/[0.18] aria-expanded:from-[#EAECEF] aria-expanded:to-[#F2F4F7]",
          "dark:border-white/[0.13] dark:from-[#2C323B] dark:via-[#262B33] dark:to-[#21252C] dark:text-[#EEF2F6]",
          "dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.14),inset_0_-1px_0_rgba(0,0,0,0.38),0_1px_2.5px_rgba(0,0,0,0.42)]",
          "dark:hover:border-white/[0.20] dark:hover:from-[#343B46] dark:hover:via-[#2D333D] dark:hover:to-[#262B33]",
          "dark:hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.18),inset_0_-1px_0_rgba(0,0,0,0.42),0_2px_5px_rgba(0,0,0,0.50)]",
          "dark:active:from-[#1B1F25] dark:active:via-[#1F242B] dark:active:to-[#232830]",
          "dark:active:shadow-[inset_0_2px_4px_rgba(0,0,0,0.68),inset_0_0_0_1px_rgba(255,255,255,0.06)]",
          "dark:aria-expanded:border-white/[0.20] dark:aria-expanded:from-[#2F3540] dark:aria-expanded:to-[#242931]",
        ].join(" "),
        ghost: [
          "border-0 bg-transparent text-foreground/85 shadow-none",
          "hover:bg-black/[0.045] hover:text-foreground hover:shadow-[inset_0_1px_2px_rgba(17,22,32,0.05)]",
          "active:bg-black/[0.07] aria-expanded:bg-black/[0.05] aria-expanded:text-foreground",
          "dark:hover:bg-white/[0.055] dark:hover:shadow-[inset_0_1px_2px_rgba(0,0,0,0.35)] dark:active:bg-white/[0.08] dark:aria-expanded:bg-white/[0.06]",
        ].join(" "),
        destructive:
          "skeu-keycap-destructive skeu-keycap-dish focus-visible:shadow-[0_0_0_2px_var(--skeu-panel),0_0_0_4px_rgba(224,79,79,0.65),0_0_12px_0_rgba(224,79,79,0.28)]",
        link: "border-0 bg-transparent text-foreground underline-offset-4 shadow-none hover:text-[var(--skeu-accent)] hover:underline active:translate-y-0",
      },
      size: {
        default:
          "h-9 gap-2 px-3.5 has-[>svg]:px-3 has-data-[icon=inline-end]:pr-3 has-data-[icon=inline-start]:pl-3",
        xs: "h-7 gap-1.5 rounded-[6px] px-2.5 text-xs has-[>svg]:px-2 has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2 [&_svg:not([class*='size-'])]:size-3",
        sm: "h-8 gap-1.5 rounded-[7px] px-3 text-[0.78rem] has-[>svg]:px-2.5 has-data-[icon=inline-end]:pr-2.5 has-data-[icon=inline-start]:pl-2.5 [&_svg:not([class*='size-'])]:size-3.5",
        lg: "h-10 gap-2 rounded-[10px] px-4.5 text-sm has-[>svg]:px-4 has-data-[icon=inline-end]:pr-4 has-data-[icon=inline-start]:pl-4",
        icon: "size-9 rounded-[8px]",
        "icon-xs":
          "size-7 rounded-[6px] [&_svg:not([class*='size-'])]:size-3.5",
        "icon-sm":
          "size-8 rounded-[7px] [&_svg:not([class*='size-'])]:size-3.5",
        "icon-lg": "size-10 rounded-[10px]",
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
