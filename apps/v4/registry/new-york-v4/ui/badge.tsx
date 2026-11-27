import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"
import { Slot } from "radix-ui"

export type BadgeLedState = "emerald" | "orange" | "off"

const badgeVariants = cva(
  "group/badge inline-flex h-[22px] w-fit shrink-0 items-center justify-center gap-1.5 overflow-hidden rounded-[6px] border px-2 text-[11px] font-medium tracking-[0.01em] whitespace-nowrap transition-[opacity,border-color,box-shadow] duration-150 select-none focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/40 has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/30 [&>svg]:pointer-events-none [&>svg]:size-3!",
  {
    variants: {
      variant: {
        default:
          "border-black/[0.08] bg-[#2B2D32] text-[#FAFAFB] [a&]:hover:bg-[#363940] dark:border-white/70 dark:bg-[#F2F5F7] dark:text-[#141619] dark:[a&]:hover:bg-[#E4E8EE]",
        secondary:
          "border-black/[0.06] bg-[#EFEFF2] text-[#45474D] [a&]:hover:bg-[#E6E7EC] dark:border-white/[0.07] dark:bg-[#272B30] dark:text-[#C5C9CE] dark:[a&]:hover:bg-[#2F343A]",
        outline:
          "border-black/[0.10] bg-transparent text-muted-foreground [a&]:hover:bg-black/[0.03] [a&]:hover:text-foreground dark:border-white/[0.10] dark:[a&]:hover:bg-white/[0.04]",
        accent:
          "border-[#B53404] bg-[#E24608] text-white [a&]:hover:bg-[#EB5214] dark:border-[#9E2A02]",
        emerald:
          "border-[#45C19F]/30 bg-[#45C19F]/10 text-[#1F7A60] dark:border-[#45C19F]/40 dark:bg-[#1D2F31] dark:text-[#58C4A4]",
        destructive:
          "border-[#C93535]/25 bg-[#C93535]/10 text-[#A82424] dark:border-[#D44040]/35 dark:bg-[#D44040]/15 dark:text-[#F07878]",
        ghost:
          "border-transparent bg-transparent text-muted-foreground hover:bg-black/[0.04] hover:text-foreground dark:hover:bg-white/[0.05]",
        link: "border-transparent bg-transparent text-foreground underline-offset-4 hover:text-[#E24608] hover:underline",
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

  return (
    <Comp
      data-slot="badge"
      data-variant={variant}
      data-led={led}
      className={cn(badgeVariants({ variant }), className)}
      {...props}
    >
      {!asChild && led ? (
        <>
          <span
            aria-hidden="true"
            data-slot="badge-led"
            data-led={led}
            className={cn("skeu-led size-[5px]", `skeu-led-${led}`)}
          />
          {children}
        </>
      ) : (
        children
      )}
    </Comp>
  )
}

export { Badge, badgeVariants }
