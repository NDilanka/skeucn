import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"
import { Slot } from "radix-ui"

import { Separator } from "@/registry/new-york-v4/ui/separator"

const buttonGroupVariants = cva(
  [
    "inline-flex w-fit items-stretch has-[>[data-slot=button-group]]:gap-2",
    "[&>*]:focus-visible:relative [&>*]:focus-visible:z-10",
    "has-[select[aria-hidden=true]:last-child]:[&>[data-slot=select-trigger]:last-of-type]:rounded-r-[8px]",
    "[&>[data-slot=select-trigger]:not([class*='w-'])]:w-fit [&>input]:flex-1",
  ].join(" "),
  {
    variants: {
      orientation: {
        horizontal: [
          "[&>*:not(:first-child)]:rounded-l-none [&>*:not(:first-child)]:border-l-0",
          "[&>*:not(:last-child)]:rounded-r-none",
          "[&>[data-slot=button]:not(:first-child)]:-ml-px",
          "[&>[data-slot=button]:not(:last-child)]:after:pointer-events-none [&>[data-slot=button]:not(:last-child)]:after:absolute [&>[data-slot=button]:not(:last-child)]:after:inset-y-1.5 [&>[data-slot=button]:not(:last-child)]:after:right-0 [&>[data-slot=button]:not(:last-child)]:after:w-px [&>[data-slot=button]:not(:last-child)]:after:bg-black/[0.08] dark:[&>[data-slot=button]:not(:last-child)]:after:bg-white/[0.08]",
        ].join(" "),
        vertical: [
          "flex-col",
          "[&>*:not(:first-child)]:rounded-t-none [&>*:not(:first-child)]:border-t-0",
          "[&>*:not(:last-child)]:rounded-b-none",
          "[&>[data-slot=button]:not(:first-child)]:-mt-px",
          "[&>[data-slot=button]:not(:last-child)]:after:pointer-events-none [&>[data-slot=button]:not(:last-child)]:after:absolute [&>[data-slot=button]:not(:last-child)]:after:inset-x-1.5 [&>[data-slot=button]:not(:last-child)]:after:bottom-0 [&>[data-slot=button]:not(:last-child)]:after:h-px [&>[data-slot=button]:not(:last-child)]:after:bg-black/[0.08] dark:[&>[data-slot=button]:not(:last-child)]:after:bg-white/[0.08]",
        ].join(" "),
      },
    },
    defaultVariants: {
      orientation: "horizontal",
    },
  }
)

function ButtonGroup({
  className,
  orientation,
  ...props
}: React.ComponentProps<"div"> & VariantProps<typeof buttonGroupVariants>) {
  return (
    <div
      role="group"
      data-slot="button-group"
      data-orientation={orientation}
      className={cn(buttonGroupVariants({ orientation }), className)}
      {...props}
    />
  )
}

function ButtonGroupText({
  className,
  asChild = false,
  ...props
}: React.ComponentProps<"div"> & {
  asChild?: boolean
}) {
  const Comp = asChild ? Slot.Root : "div"

  return (
    <Comp
      className={cn(
        "flex items-center gap-2 rounded-[8px] border border-black/[0.08] bg-gradient-to-b from-[#ECEEF1] to-[#E5E7EC] px-3.5 text-[0.8125rem] font-medium text-foreground/80 shadow-[inset_0_1px_0_rgba(255,255,255,0.85),0_1px_2px_rgba(17,20,28,0.04)] dark:border-white/[0.08] dark:from-[#22262B] dark:to-[#1C1F24] dark:text-foreground/80 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.07),0_1px_2px_rgba(0,0,0,0.35)] [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4",
        className
      )}
      {...props}
    />
  )
}

function ButtonGroupSeparator({
  className,
  orientation = "vertical",
  ...props
}: React.ComponentProps<typeof Separator>) {
  return (
    <Separator
      data-slot="button-group-separator"
      orientation={orientation}
      className={cn(
        "relative m-0! self-stretch bg-black/[0.09] data-[orientation=vertical]:h-auto dark:bg-white/[0.09]",
        className
      )}
      {...props}
    />
  )
}

export {
  ButtonGroup,
  ButtonGroupSeparator,
  ButtonGroupText,
  buttonGroupVariants,
}
