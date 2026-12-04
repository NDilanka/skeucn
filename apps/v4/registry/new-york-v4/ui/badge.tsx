import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"
import { Slot } from "radix-ui"

export type BadgeLedState =
  | "emerald"
  | "orange"
  | "amber"
  | "red"
  | "warm"
  | "off"

const badgeVariants = cva(
  "group/badge skeu-focus-halo inline-flex h-[22px] w-fit shrink-0 items-center justify-center gap-1.5 rounded-[6px] border px-2 text-[11px] font-medium tracking-[0.015em] whitespace-nowrap transition-[opacity,border-color,box-shadow,transform] duration-150 select-none has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/30 [&>svg]:pointer-events-none [&>svg]:size-3!",
  {
    variants: {
      variant: {
        default:
          "skeu-keycap-primary border-transparent [a&]:hover:brightness-105",
        secondary:
          "skeu-surface border-transparent text-foreground/85 [a&]:hover:skeu-surface-hover",
        outline:
          "skeu-well text-foreground/80 [a&]:hover:text-foreground",
        accent:
          "skeu-keycap-accent border-transparent [a&]:hover:brightness-105",
        emerald:
          "border-[#228B6B]/30 bg-gradient-to-b from-[#EAF7F2] to-[#DCF0E8] text-[#13694F] shadow-[inset_0_1px_0_rgba(255,255,255,0.85),0_1px_1.5px_rgba(17,22,32,0.06)] dark:border-[#45C19F]/35 dark:from-[#1B3330] dark:to-[#152826] dark:text-[#6CE0BD] dark:shadow-[inset_0_1px_0_rgba(108,224,189,0.16),0_1px_2.5px_rgba(0,0,0,0.45)]",
        destructive:
          "border-[#C43030]/30 bg-gradient-to-b from-[#FCEEEE] to-[#F7E0E0] text-[#9E1F1F] shadow-[inset_0_1px_0_rgba(255,255,255,0.8),0_1px_1.5px_rgba(17,22,32,0.06)] [a&]:hover:brightness-98 dark:border-[#E04F4F]/35 dark:from-[#331B1D] dark:to-[#281416] dark:text-[#F58585] dark:shadow-[inset_0_1px_0_rgba(245,133,133,0.14),0_1px_2.5px_rgba(0,0,0,0.45)]",
        ghost:
          "border-transparent bg-transparent text-muted-foreground hover:bg-black/[0.045] hover:text-foreground dark:hover:bg-white/[0.055]",
        link: "border-transparent bg-transparent text-foreground underline-offset-4 hover:text-[var(--skeu-accent)] hover:underline",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

function Badge({
  className,
  variant = "default",
  asChild = false,
  led,
  children,
  ...props
}: React.ComponentProps<"span"> &
  VariantProps<typeof badgeVariants> & {
    asChild?: boolean
    led?: BadgeLedState
  }) {
  const Comp = asChild ? Slot.Root : "span"

  const ledIndicator = led ? (
    <span
      aria-hidden="true"
      data-slot="badge-led"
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
      data-slot="badge"
      data-variant={variant}
      data-led={led}
      className={cn(badgeVariants({ variant }), className)}
      {...props}
    >
      {content}
    </Comp>
  )
}

export { Badge, badgeVariants }
