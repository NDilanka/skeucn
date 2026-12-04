"use client"

import * as React from "react"
import { cn } from "cn"
import { Drawer as DrawerPrimitive } from "vaul"

function Drawer({
  ...props
}: React.ComponentProps<typeof DrawerPrimitive.Root>) {
  return <DrawerPrimitive.Root data-slot="drawer" {...props} />
}

function DrawerTrigger({
  ...props
}: React.ComponentProps<typeof DrawerPrimitive.Trigger>) {
  return <DrawerPrimitive.Trigger data-slot="drawer-trigger" {...props} />
}

function DrawerPortal({
  ...props
}: React.ComponentProps<typeof DrawerPrimitive.Portal>) {
  return <DrawerPrimitive.Portal data-slot="drawer-portal" {...props} />
}

function DrawerClose({
  ...props
}: React.ComponentProps<typeof DrawerPrimitive.Close>) {
  return <DrawerPrimitive.Close data-slot="drawer-close" {...props} />
}

function DrawerOverlay({
  className,
  ...props
}: React.ComponentProps<typeof DrawerPrimitive.Overlay>) {
  return (
    <DrawerPrimitive.Overlay
      data-slot="drawer-overlay"
      className={cn(
        "fixed inset-0 z-50 bg-black/30 backdrop-blur-[3px] data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:animate-in data-[state=open]:fade-in-0 dark:bg-black/62",
        className
      )}
      {...props}
    />
  )
}

function DrawerContent({
  className,
  children,
  ...props
}: React.ComponentProps<typeof DrawerPrimitive.Content>) {
  return (
    <DrawerPortal data-slot="drawer-portal">
      <DrawerOverlay />
      <DrawerPrimitive.Content
        data-slot="drawer-content"
        className={cn(
          "skeu-chassis skeu-grain group/drawer-content fixed z-50 flex h-auto flex-col border-0! text-foreground outline-none [--skeu-chassis-shadow:inset_0_1px_0_rgba(255,255,255,1),0_4px_12px_rgba(17,22,32,0.10),0_24px_56px_-12px_rgba(17,22,32,0.24)] dark:[--skeu-chassis-shadow:inset_0_1px_0_rgba(255,255,255,0.14),0_6px_16px_rgba(0,0,0,0.58),0_28px_64px_-12px_rgba(0,0,0,0.82)]",
          "data-[vaul-drawer-direction=top]:inset-x-0 data-[vaul-drawer-direction=top]:top-0 data-[vaul-drawer-direction=top]:mb-24 data-[vaul-drawer-direction=top]:max-h-[80vh] data-[vaul-drawer-direction=top]:rounded-b-2xl data-[vaul-drawer-direction=top]:border-b! data-[vaul-drawer-direction=top]:border-black/[0.08]! dark:data-[vaul-drawer-direction=top]:border-white/[0.10]!",
          "data-[vaul-drawer-direction=bottom]:inset-x-0 data-[vaul-drawer-direction=bottom]:bottom-0 data-[vaul-drawer-direction=bottom]:mt-24 data-[vaul-drawer-direction=bottom]:max-h-[80vh] data-[vaul-drawer-direction=bottom]:rounded-t-2xl data-[vaul-drawer-direction=bottom]:border-t! data-[vaul-drawer-direction=bottom]:border-black/[0.08]! dark:data-[vaul-drawer-direction=bottom]:border-white/[0.10]!",
          "data-[vaul-drawer-direction=right]:inset-y-0 data-[vaul-drawer-direction=right]:right-0 data-[vaul-drawer-direction=right]:w-3/4 data-[vaul-drawer-direction=right]:rounded-l-2xl data-[vaul-drawer-direction=right]:border-l! data-[vaul-drawer-direction=right]:border-black/[0.08]! data-[vaul-drawer-direction=right]:sm:max-w-sm dark:data-[vaul-drawer-direction=right]:border-white/[0.10]!",
          "data-[vaul-drawer-direction=left]:inset-y-0 data-[vaul-drawer-direction=left]:left-0 data-[vaul-drawer-direction=left]:w-3/4 data-[vaul-drawer-direction=left]:rounded-r-2xl data-[vaul-drawer-direction=left]:border-r! data-[vaul-drawer-direction=left]:border-black/[0.08]! data-[vaul-drawer-direction=left]:sm:max-w-sm dark:data-[vaul-drawer-direction=left]:border-white/[0.10]!",
          className
        )}
        {...props}
      >
        <div
          data-slot="drawer-handle"
          aria-hidden="true"
          className="relative z-[2] mx-auto mt-3.5 hidden h-2 w-16 shrink-0 items-center justify-center rounded-full bg-gradient-to-b from-[#FFFFFF] via-[#ECEFF4] to-[#D6DBE4] p-[1.5px] shadow-[inset_0_1px_0_rgba(255,255,255,1),inset_0_-1px_0_rgba(17,22,32,0.16),0_1px_2px_rgba(17,22,32,0.16)] group-data-[vaul-drawer-direction=bottom]/drawer-content:flex dark:from-[#4C5462] dark:via-[#3A414C] dark:to-[#282D35] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.24),inset_0_-1px_0_rgba(0,0,0,0.65),0_1.5px_3px_rgba(0,0,0,0.72)]"
        >
          <span className="skeu-knurled-h block h-full w-10 rounded-full opacity-90" />
        </div>
        {children}
      </DrawerPrimitive.Content>
    </DrawerPortal>
  )
}

function DrawerHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="drawer-header"
      className={cn(
        "skeu-seam-bottom relative z-[2] flex flex-col gap-0.5 p-4 group-data-[vaul-drawer-direction=bottom]/drawer-content:text-center group-data-[vaul-drawer-direction=top]/drawer-content:text-center md:gap-1.5 md:text-left",
        className
      )}
      {...props}
    />
  )
}

function DrawerFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="drawer-footer"
      className={cn(
        "skeu-seam-top relative z-[2] mt-auto flex flex-col gap-2 bg-black/[0.02] p-4 dark:bg-black/22",
        className
      )}
      {...props}
    />
  )
}

function DrawerTitle({
  className,
  ...props
}: React.ComponentProps<typeof DrawerPrimitive.Title>) {
  return (
    <DrawerPrimitive.Title
      data-slot="drawer-title"
      className={cn(
        "text-[0.9375rem] font-semibold tracking-[-0.015em] text-foreground",
        className
      )}
      {...props}
    />
  )
}

function DrawerDescription({
  className,
  ...props
}: React.ComponentProps<typeof DrawerPrimitive.Description>) {
  return (
    <DrawerPrimitive.Description
      data-slot="drawer-description"
      className={cn("text-[0.8125rem] text-muted-foreground", className)}
      {...props}
    />
  )
}

export {
  Drawer,
  DrawerPortal,
  DrawerOverlay,
  DrawerTrigger,
  DrawerClose,
  DrawerContent,
  DrawerHeader,
  DrawerFooter,
  DrawerTitle,
  DrawerDescription,
}
