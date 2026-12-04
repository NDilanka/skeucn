import * as React from "react"
import { cn } from "cn"

function Card({
  className,
  size = "default",
  surface = "chassis",
  ...props
}: React.ComponentProps<"div"> & {
  size?: "default" | "sm"
  surface?: "chassis" | "panel" | "well"
}) {
  return (
    <div
      data-slot="card"
      data-size={size}
      data-surface={surface}
      className={cn(
        "group/card relative flex flex-col gap-(--card-spacing) rounded-2xl py-(--card-spacing) text-sm text-card-foreground [--card-spacing:--spacing(6)] has-data-[slot=card-footer]:pb-0 has-[>img:first-child]:pt-0 data-[size=sm]:rounded-xl data-[size=sm]:[--card-spacing:--spacing(4)] data-[size=sm]:has-data-[slot=card-footer]:pb-0 *:[img:first-child]:rounded-t-[calc(var(--radius-2xl)-1px)] *:[img:last-child]:rounded-b-[calc(var(--radius-2xl)-1px)] data-[size=sm]:*:[img:first-child]:rounded-t-[calc(var(--radius-xl)-1px)] data-[size=sm]:*:[img:last-child]:rounded-b-[calc(var(--radius-xl)-1px)]",
        surface === "chassis" && "skeu-chassis skeu-grain",
        surface === "panel" && "skeu-chassis",
        surface === "well" && "skeu-well",
        className
      )}
      {...props}
    />
  )
}

function CardHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-header"
      className={cn(
        "group/card-header @container/card-header relative z-[2] grid auto-rows-min items-start gap-1.5 rounded-t-2xl px-(--card-spacing) has-data-[slot=card-action]:grid-cols-[1fr_auto] has-data-[slot=card-description]:grid-rows-[auto_auto] [.border-b]:skeu-seam-bottom [.border-b]:pb-(--card-spacing)",
        className
      )}
      {...props}
    />
  )
}

function CardTitle({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-title"
      className={cn(
        "font-heading text-[0.9375rem] leading-snug font-medium tracking-[-0.015em] text-card-foreground group-data-[size=sm]/card:text-sm",
        className
      )}
      {...props}
    />
  )
}

function CardDescription({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-description"
      className={cn(
        "text-[0.8125rem] leading-relaxed text-muted-foreground",
        className
      )}
      {...props}
    />
  )
}

function CardAction({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-action"
      className={cn(
        "col-start-2 row-span-2 row-start-1 self-start justify-self-end",
        className
      )}
      {...props}
    />
  )
}

function CardContent({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-content"
      className={cn("relative z-[2] px-(--card-spacing)", className)}
      {...props}
    />
  )
}

function CardFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-footer"
      className={cn(
        "skeu-seam-top relative z-[2] flex items-center rounded-b-2xl bg-black/[0.015] px-(--card-spacing) py-4 group-data-[size=sm]/card:rounded-b-xl dark:bg-black/[0.16]",
        className
      )}
      {...props}
    />
  )
}

export {
  Card,
  CardHeader,
  CardFooter,
  CardTitle,
  CardAction,
  CardDescription,
  CardContent,
}
