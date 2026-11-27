import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"
import { Slot } from "radix-ui"

function BubbleGroup({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="bubble-group"
      className={cn("flex min-w-0 flex-col gap-2", className)}
      {...props}
    />
  )
}

const bubbleVariants = cva(
  "group/bubble relative flex w-fit max-w-[80%] min-w-0 flex-col gap-1 group-data-[align=end]/message:self-end data-[align=end]:self-end data-[variant=ghost]:max-w-full",
  {
    variants: {
      variant: {
        default: [
          "*:data-[slot=bubble-content]:border-0",
          "*:data-[slot=bubble-content]:bg-gradient-to-b *:data-[slot=bubble-content]:from-[#3B3E46] *:data-[slot=bubble-content]:via-[#2C2F36] *:data-[slot=bubble-content]:to-[#1F2127] *:data-[slot=bubble-content]:text-[#F8F9FA]",
          "*:data-[slot=bubble-content]:shadow-[inset_0_1px_0.5px_rgba(255,255,255,0.18),inset_0_-1px_1px_rgba(0,0,0,0.42),inset_0_0_0_1px_rgba(0,0,0,0.24),0_1px_2px_rgba(17,20,28,0.18),0_4px_10px_-3px_rgba(17,20,28,0.16)]",
          "dark:*:data-[slot=bubble-content]:from-[#EFF2F6] dark:*:data-[slot=bubble-content]:via-[#E3E7ED] dark:*:data-[slot=bubble-content]:to-[#D5DAE2] dark:*:data-[slot=bubble-content]:text-[#14161A]",
          "dark:*:data-[slot=bubble-content]:shadow-[inset_0_1px_0_rgba(255,255,255,0.95),inset_0_-1px_1px_rgba(0,0,0,0.14),inset_0_0_0_1px_rgba(255,255,255,0.22),0_1.5px_3px_rgba(0,0,0,0.44)]",
          "[&>[data-slot=bubble-content]:is(button,a):hover]:brightness-105",
        ].join(" "),
        secondary: [
          "*:data-[slot=bubble-content]:skeu-surface *:data-[slot=bubble-content]:text-secondary-foreground",
          "[&>[data-slot=bubble-content]:is(button,a):hover]:brightness-[0.98] dark:[&>[data-slot=bubble-content]:is(button,a):hover]:brightness-110",
        ].join(" "),
        muted: [
          "*:data-[slot=bubble-content]:skeu-well *:data-[slot=bubble-content]:text-foreground",
          "[&>[data-slot=bubble-content]:is(button,a):hover]:brightness-[0.98] dark:[&>[data-slot=bubble-content]:is(button,a):hover]:brightness-110",
        ].join(" "),
        tinted:
          "*:data-[slot=bubble-content]:bg-[oklch(from_var(--primary)_0.93_calc(c*0.4)_h)] *:data-[slot=bubble-content]:text-foreground dark:*:data-[slot=bubble-content]:bg-[oklch(from_var(--primary)_0.3_calc(c*0.4)_h)] [&>[data-slot=bubble-content]:is(button,a):hover]:bg-[oklch(from_var(--primary)_0.88_calc(c*0.5)_h)] dark:[&>[data-slot=bubble-content]:is(button,a):hover]:bg-[oklch(from_var(--primary)_0.35_calc(c*0.5)_h)]",
        outline: [
          "*:data-[slot=bubble-content]:skeu-chassis *:data-[slot=bubble-content]:text-foreground",
          "[&>[data-slot=bubble-content]:is(button,a):hover]:bg-black/[0.03] dark:[&>[data-slot=bubble-content]:is(button,a):hover]:bg-white/[0.04]",
        ].join(" "),
        ghost:
          "border-none *:data-[slot=bubble-content]:rounded-none *:data-[slot=bubble-content]:border-0 *:data-[slot=bubble-content]:bg-transparent *:data-[slot=bubble-content]:p-0 *:data-[slot=bubble-content]:shadow-none [&>[data-slot=bubble-content]:is(button,a):hover]:bg-black/[0.035] [&>[data-slot=bubble-content]:is(button,a):hover]:text-foreground dark:[&>[data-slot=bubble-content]:is(button,a):hover]:bg-white/[0.045]",
        destructive:
          "*:data-[slot=bubble-content]:border *:data-[slot=bubble-content]:border-[#C93535]/20 *:data-[slot=bubble-content]:bg-[#C93535]/[0.08] *:data-[slot=bubble-content]:text-[#A82828] dark:*:data-[slot=bubble-content]:border-[#D44040]/28 dark:*:data-[slot=bubble-content]:bg-[#D44040]/[0.16] dark:*:data-[slot=bubble-content]:text-[#EE7878] [&>[data-slot=bubble-content]:is(button,a):hover]:bg-[#C93535]/[0.14] dark:[&>[data-slot=bubble-content]:is(button,a):hover]:bg-[#D44040]/[0.24]",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

function Bubble({
  variant = "default",
  align = "start",
  className,
  ...props
}: React.ComponentProps<"div"> &
  VariantProps<typeof bubbleVariants> & {
    align?: "start" | "end"
  }) {
  return (
    <div
      data-slot="bubble"
      data-variant={variant}
      data-align={align}
      className={cn(bubbleVariants({ variant }), className)}
      {...props}
    />
  )
}

function BubbleContent({
  asChild = false,
  className,
  ...props
}: React.ComponentProps<"div"> & {
  asChild?: boolean
}) {
  const Comp = asChild ? Slot.Root : "div"

  return (
    <Comp
      data-slot="bubble-content"
      className={cn(
        "w-fit max-w-full min-w-0 overflow-hidden rounded-2xl px-3.5 py-2 text-[0.875rem] leading-relaxed wrap-break-word group-data-[align=end]/bubble:self-end [button]:text-left [button,a]:transition-[background-color,box-shadow,filter] [button,a]:outline-none [button,a]:focus-visible:ring-2 [button,a]:focus-visible:ring-ring/45",
        className
      )}
      {...props}
    />
  )
}

const bubbleReactionsVariants = cva(
  "skeu-surface absolute z-10 flex w-fit shrink-0 items-center justify-center gap-1 rounded-full border-0 px-1.5 py-0.5 text-sm ring-2 ring-background has-[button]:p-0",
  {
    variants: {
      side: {
        top: "top-0 -translate-y-3/4",
        bottom: "bottom-0 translate-y-3/4",
      },
      align: {
        start: "left-3",
        end: "right-3",
      },
    },
    defaultVariants: {
      side: "bottom",
      align: "end",
    },
  }
)

function BubbleReactions({
  side = "bottom",
  align = "end",
  className,
  ...props
}: React.ComponentProps<"div"> & {
  align?: "start" | "end"
  side?: "top" | "bottom"
}) {
  return (
    <div
      data-slot="bubble-reactions"
      data-align={align}
      data-side={side}
      className={cn(bubbleReactionsVariants({ side, align }), className)}
      {...props}
    />
  )
}

export { BubbleGroup, Bubble, BubbleContent, BubbleReactions }
