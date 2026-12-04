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
          "*:data-[slot=bubble-content]:bg-[image:var(--skeu-primary-bg)] *:data-[slot=bubble-content]:text-[var(--skeu-primary-fg)] *:data-[slot=bubble-content]:shadow-[var(--skeu-primary-shadow)]",
          "[&>[data-slot=bubble-content]:is(button,a):hover]:bg-[image:var(--skeu-primary-bg-hover)]",
        ].join(" "),
        secondary: [
          "*:data-[slot=bubble-content]:skeu-surface *:data-[slot=bubble-content]:text-secondary-foreground",
          "[&>[data-slot=bubble-content]:is(button,a):hover]:skeu-surface-hover",
        ].join(" "),
        muted: [
          "*:data-[slot=bubble-content]:skeu-well *:data-[slot=bubble-content]:text-foreground",
          "[&>[data-slot=bubble-content]:is(button,a):hover]:brightness-[0.985] dark:[&>[data-slot=bubble-content]:is(button,a):hover]:brightness-110",
        ].join(" "),
        tinted:
          "*:data-[slot=bubble-content]:border *:data-[slot=bubble-content]:border-[#228B6B]/25 *:data-[slot=bubble-content]:bg-[#228B6B]/[0.09] *:data-[slot=bubble-content]:text-foreground *:data-[slot=bubble-content]:shadow-[inset_0_1px_0_rgba(255,255,255,0.65),0_1px_3px_rgba(17,22,32,0.06)] dark:*:data-[slot=bubble-content]:border-[#45C19F]/30 dark:*:data-[slot=bubble-content]:bg-[#17282A] dark:*:data-[slot=bubble-content]:shadow-[inset_0_1px_0_rgba(69,193,159,0.18),0_2px_6px_rgba(0,0,0,0.42)] [&>[data-slot=bubble-content]:is(button,a):hover]:bg-[#228B6B]/[0.14] dark:[&>[data-slot=bubble-content]:is(button,a):hover]:bg-[#1D3335]",
        outline: [
          "*:data-[slot=bubble-content]:skeu-chassis *:data-[slot=bubble-content]:text-foreground",
          "[&>[data-slot=bubble-content]:is(button,a):hover]:skeu-surface-hover",
        ].join(" "),
        ghost:
          "border-none *:data-[slot=bubble-content]:rounded-none *:data-[slot=bubble-content]:border-0 *:data-[slot=bubble-content]:bg-transparent *:data-[slot=bubble-content]:p-0 *:data-[slot=bubble-content]:shadow-none [&>[data-slot=bubble-content]:is(button,a):hover]:bg-black/[0.035] [&>[data-slot=bubble-content]:is(button,a):hover]:text-foreground dark:[&>[data-slot=bubble-content]:is(button,a):hover]:bg-white/[0.045]",
        destructive:
          "*:data-[slot=bubble-content]:border *:data-[slot=bubble-content]:border-[#C43030]/25 *:data-[slot=bubble-content]:bg-gradient-to-b *:data-[slot=bubble-content]:from-[#FCF5F5] *:data-[slot=bubble-content]:to-[#F5EAEA] *:data-[slot=bubble-content]:text-[#A22222] *:data-[slot=bubble-content]:shadow-[inset_0_1px_0_rgba(255,255,255,0.88),inset_3px_0_0_var(--skeu-crimson),0_1px_3px_rgba(17,22,32,0.06)] dark:*:data-[slot=bubble-content]:border-[#E04F4F]/30 dark:*:data-[slot=bubble-content]:from-[#261A1C] dark:*:data-[slot=bubble-content]:to-[#1C1315] dark:*:data-[slot=bubble-content]:text-[#F48A8A] dark:*:data-[slot=bubble-content]:shadow-[inset_0_1px_0_rgba(255,220,220,0.09),inset_3px_0_0_var(--skeu-crimson),0_2px_6px_rgba(0,0,0,0.44)] [&>[data-slot=bubble-content]:is(button,a):hover]:brightness-[0.985] dark:[&>[data-slot=bubble-content]:is(button,a):hover]:brightness-110",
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
        "skeu-focus-halo w-fit max-w-full min-w-0 rounded-2xl px-3.5 py-2.5 text-[0.875rem] leading-relaxed wrap-break-word group-data-[align=end]/bubble:self-end [button]:text-left [button,a]:transition-[transform,box-shadow,border-color,opacity] [button,a]:outline-none",
        className
      )}
      {...props}
    />
  )
}

const bubbleReactionsVariants = cva(
  "skeu-surface absolute z-10 flex w-fit shrink-0 items-center justify-center gap-1 rounded-full px-1.5 py-0.5 text-sm has-[button]:p-0",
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
