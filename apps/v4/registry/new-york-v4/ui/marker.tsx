import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"
import { Slot } from "radix-ui"

const markerVariants = cva(
  "group/marker relative flex min-h-4 w-full items-center gap-2 text-left text-[0.8125rem] text-muted-foreground [&_svg:not([class*='size-'])]:size-4 [a]:underline [a]:underline-offset-3 [a]:hover:text-foreground",
  {
    variants: {
      variant: {
        default: "gap-2",
        separator: [
          "before:mr-2 before:h-[2px] before:min-w-0 before:flex-1 before:bg-[linear-gradient(180deg,var(--skeu-seam-dark)_0_1px,var(--skeu-seam-light)_1px_2px)]",
          "after:ml-2 after:h-[2px] after:min-w-0 after:flex-1 after:bg-[linear-gradient(180deg,var(--skeu-seam-dark)_0_1px,var(--skeu-seam-light)_1px_2px)]",
        ].join(" "),
        border: "skeu-seam-bottom pb-2",
      },
    },
  }
)

function Marker({
  className,
  variant = "default",
  asChild = false,
  ...props
}: React.ComponentProps<"div"> &
  VariantProps<typeof markerVariants> & {
    asChild?: boolean
  }) {
  const Comp = asChild ? Slot.Root : "div"

  return (
    <Comp
      data-slot="marker"
      data-variant={variant}
      className={cn(markerVariants({ variant, className }))}
      {...props}
    />
  )
}

function MarkerIcon({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="marker-icon"
      aria-hidden="true"
      className={cn(
        "skeu-surface inline-flex size-5 shrink-0 items-center justify-center rounded-full text-foreground/80 [&_svg:not([class*='size-'])]:size-3",
        className
      )}
      {...props}
    />
  )
}

function MarkerContent({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="marker-content"
      className={cn(
        "min-w-0 wrap-break-word group-data-[variant=separator]/marker:skeu-surface group-data-[variant=separator]/marker:flex-none group-data-[variant=separator]/marker:rounded-full group-data-[variant=separator]/marker:px-2.5 group-data-[variant=separator]/marker:py-0.5 group-data-[variant=separator]/marker:text-center group-data-[variant=separator]/marker:text-[11px] group-data-[variant=separator]/marker:font-medium group-data-[variant=separator]/marker:tracking-[0.015em] group-data-[variant=separator]/marker:text-foreground/85 *:[a]:underline *:[a]:underline-offset-3 *:[a]:hover:text-foreground",
        className
      )}
      {...props}
    />
  )
}

export { Marker, MarkerIcon, MarkerContent, markerVariants }
