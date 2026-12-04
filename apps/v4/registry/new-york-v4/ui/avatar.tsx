"use client"

import * as React from "react"
import { cn } from "cn"
import { Avatar as AvatarPrimitive } from "radix-ui"

function Avatar({
  className,
  size = "default",
  ...props
}: React.ComponentProps<typeof AvatarPrimitive.Root> & {
  size?: "default" | "sm" | "lg"
}) {
  return (
    <AvatarPrimitive.Root
      data-slot="avatar"
      data-size={size}
      className={cn(
        "group/avatar skeu-bezel relative flex size-8 shrink-0 rounded-full bg-gradient-to-b from-[#FFFFFF] via-[#E9ECF1] to-[#CFD4DE] p-[2px] select-none data-[size=lg]:size-10 data-[size=sm]:size-6 dark:from-[#3C424D] dark:via-[#2A2F37] dark:to-[#1A1E24]",
        "after:pointer-events-none after:absolute after:inset-[2px] after:rounded-full after:bg-[radial-gradient(120%_100%_at_25%_15%,rgba(255,255,255,0.36)_0%,rgba(255,255,255,0.05)_38%,transparent_65%)] after:shadow-[inset_0_1px_2px_rgba(17,22,32,0.18)] dark:after:bg-[radial-gradient(120%_100%_at_25%_15%,rgba(255,255,255,0.16)_0%,rgba(255,255,255,0.03)_38%,transparent_65%)] dark:after:shadow-[inset_0_1.5px_3px_rgba(0,0,0,0.65)]",
        className
      )}
      {...props}
    />
  )
}

function AvatarImage({
  className,
  ...props
}: React.ComponentProps<typeof AvatarPrimitive.Image>) {
  return (
    <AvatarPrimitive.Image
      data-slot="avatar-image"
      className={cn(
        "aspect-square size-full rounded-full object-cover",
        className
      )}
      {...props}
    />
  )
}

function AvatarFallback({
  className,
  ...props
}: React.ComponentProps<typeof AvatarPrimitive.Fallback>) {
  return (
    <AvatarPrimitive.Fallback
      data-slot="avatar-fallback"
      className={cn(
        "skeu-brushed flex size-full items-center justify-center rounded-full text-xs font-medium tracking-[-0.01em] text-foreground/85 group-data-[size=sm]/avatar:text-[10px]",
        className
      )}
      {...props}
    />
  )
}

function AvatarBadge({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="avatar-badge"
      className={cn(
        "absolute right-0 bottom-0 z-10 inline-flex items-center justify-center rounded-full bg-primary text-primary-foreground shadow-[0_0_0_2px_var(--skeu-panel),0_1px_2px_rgba(0,0,0,0.25)] select-none",
        "group-data-[size=sm]/avatar:size-2 group-data-[size=sm]/avatar:[&>svg]:hidden",
        "group-data-[size=default]/avatar:size-2.5 group-data-[size=default]/avatar:[&>svg]:size-2",
        "group-data-[size=lg]/avatar:size-3 group-data-[size=lg]/avatar:[&>svg]:size-2",
        className
      )}
      {...props}
    />
  )
}

function AvatarGroup({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="avatar-group"
      className={cn("group/avatar-group flex -space-x-2", className)}
      {...props}
    />
  )
}

function AvatarGroupCount({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="avatar-group-count"
      className={cn(
        "skeu-surface relative flex size-8 shrink-0 items-center justify-center rounded-full text-xs font-medium text-muted-foreground tabular-nums group-has-data-[size=lg]/avatar-group:size-10 group-has-data-[size=sm]/avatar-group:size-6 [&>svg]:size-4 group-has-data-[size=lg]/avatar-group:[&>svg]:size-5 group-has-data-[size=sm]/avatar-group:[&>svg]:size-3",
        className
      )}
      {...props}
    />
  )
}

export {
  Avatar,
  AvatarImage,
  AvatarFallback,
  AvatarBadge,
  AvatarGroup,
  AvatarGroupCount,
}
