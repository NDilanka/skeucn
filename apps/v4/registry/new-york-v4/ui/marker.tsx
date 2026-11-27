import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"
import { Slot } from "radix-ui"

const markerVariants = cva(
  "group/marker relative flex min-h-4 w-full items-center gap-2 text-left text-[0.8125rem] text-muted-foreground [&_svg:not([class*='size-'])]:size-4 [a]:underline [a]:underline-offset-3 [a]:hover:text-foreground",
  {
    variants: {
      variant: {
        default: "",
        separator: [
          "before:mr-1 before:h-px before:min-w-0 before:flex-1 before:bg-black/[0.08] before:shadow-[0_1px_0_rgba(255,255,255,0.75)] dark:before:bg-white/[0.08] dark:before:shadow-[0_1px_0_rgba(255,255,255,0.035)]",
          "after:ml-1 after:h-px after:min-w-0 after:flex-1 after:bg-black/[0.08] after:shadow-[0_1px_0_rgba(255,255,255,0.75)] dark:after:bg-white/[0.08] dark:after:shadow-[0_1px_0_rgba(255,255,255,0.035)]",
        ].join(" "),
        border:
          "border-b border-black/[0.08] pb-2 shadow-[0_1px_0_rgba(255,255,255,0.72)] dark:border-white/[0.08] dark:shadow-[0_1px_0_rgba(255,255,255,0.035)]",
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
        "size-4 shrink-0 text-muted-foreground/85 [&_svg:not([class*='size-'])]:size-4",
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
        "min-w-0 wrap-break-word group-data-[variant=separator]/marker:flex-none group-data-[variant=separator]/marker:text-center *:[a]:underline *:[a]:underline-offset-3 *:[a]:hover:text-foreground",
        className
      )}
      {...props}
    />
  )
}

export { Marker, MarkerIcon, MarkerContent, markerVariants }
