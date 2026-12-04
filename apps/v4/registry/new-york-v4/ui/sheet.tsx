"use client"

import * as React from "react"
import { cn } from "cn"
import { XIcon } from "lucide-react"
import { Dialog as SheetPrimitive } from "radix-ui"

function Sheet({ ...props }: React.ComponentProps<typeof SheetPrimitive.Root>) {
  return <SheetPrimitive.Root data-slot="sheet" {...props} />
}

function SheetTrigger({
  ...props
}: React.ComponentProps<typeof SheetPrimitive.Trigger>) {
  return <SheetPrimitive.Trigger data-slot="sheet-trigger" {...props} />
}

function SheetClose({
  ...props
}: React.ComponentProps<typeof SheetPrimitive.Close>) {
  return <SheetPrimitive.Close data-slot="sheet-close" {...props} />
}

function SheetPortal({
  ...props
}: React.ComponentProps<typeof SheetPrimitive.Portal>) {
  return <SheetPrimitive.Portal data-slot="sheet-portal" {...props} />
}

function SheetOverlay({
  className,
  ...props
}: React.ComponentProps<typeof SheetPrimitive.Overlay>) {
  return (
    <SheetPrimitive.Overlay
      data-slot="sheet-overlay"
      className={cn(
        "fixed inset-0 z-50 bg-black/30 backdrop-blur-[3px] data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:animate-in data-[state=open]:fade-in-0 dark:bg-black/62",
        className
      )}
      {...props}
    />
  )
}

function SheetContent({
  className,
  children,
  side = "right",
  showCloseButton = true,
  ...props
}: React.ComponentProps<typeof SheetPrimitive.Content> & {
  side?: "top" | "right" | "bottom" | "left"
  showCloseButton?: boolean
}) {
  return (
    <SheetPortal>
      <SheetOverlay />
      <SheetPrimitive.Content
        data-slot="sheet-content"
        data-side={side}
        className={cn(
          "skeu-chassis skeu-grain fixed z-50 flex flex-col gap-4 border-0! text-foreground transition-[transform,opacity] ease-[var(--skeu-ease-tray)] outline-none [--skeu-chassis-shadow:inset_0_1px_0_rgba(255,255,255,1),0_4px_12px_rgba(17,22,32,0.10),0_24px_56px_-12px_rgba(17,22,32,0.24)] data-[state=closed]:animate-out data-[state=closed]:duration-250 data-[state=open]:animate-in data-[state=open]:duration-350 dark:[--skeu-chassis-shadow:inset_0_1px_0_rgba(255,255,255,0.14),0_6px_16px_rgba(0,0,0,0.58),0_28px_64px_-12px_rgba(0,0,0,0.82)]",
          side === "right" &&
            "inset-y-0 right-0 h-full w-3/4 rounded-l-2xl border-l! border-black/[0.08]! data-[state=closed]:slide-out-to-right data-[state=open]:slide-in-from-right sm:max-w-sm dark:border-white/[0.10]!",
          side === "left" &&
            "inset-y-0 left-0 h-full w-3/4 rounded-r-2xl border-r! border-black/[0.08]! data-[state=closed]:slide-out-to-left data-[state=open]:slide-in-from-left sm:max-w-sm dark:border-white/[0.10]!",
          side === "top" &&
            "inset-x-0 top-0 h-auto rounded-b-2xl border-b! border-black/[0.08]! data-[state=closed]:slide-out-to-top data-[state=open]:slide-in-from-top dark:border-white/[0.10]!",
          side === "bottom" &&
            "inset-x-0 bottom-0 h-auto rounded-t-2xl border-t! border-black/[0.08]! data-[state=closed]:slide-out-to-bottom data-[state=open]:slide-in-from-bottom dark:border-white/[0.10]!",
          className
        )}
        {...props}
      >
        {children}
        {showCloseButton && (
          <SheetPrimitive.Close
            data-slot="sheet-close"
            className={cn(
              "skeu-surface skeu-press skeu-focus-halo hover:skeu-surface-hover active:skeu-surface-active absolute top-4 right-4 z-[3] inline-flex size-7 cursor-pointer items-center justify-center rounded-full text-foreground/70 hover:text-foreground disabled:pointer-events-none"
            )}
          >
            <XIcon className="size-3.5" />
            <span className="sr-only">Close</span>
          </SheetPrimitive.Close>
        )}
      </SheetPrimitive.Content>
    </SheetPortal>
  )
}

function SheetHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="sheet-header"
      className={cn(
        "skeu-seam-bottom relative z-[2] flex flex-col gap-1.5 p-5",
        className
      )}
      {...props}
    />
  )
}

function SheetFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="sheet-footer"
      className={cn(
        "skeu-seam-top relative z-[2] mt-auto flex flex-col gap-2 bg-black/[0.02] p-5 dark:bg-black/22",
        className
      )}
      {...props}
    />
  )
}

function SheetTitle({
  className,
  ...props
}: React.ComponentProps<typeof SheetPrimitive.Title>) {
  return (
    <SheetPrimitive.Title
      data-slot="sheet-title"
      className={cn(
        "text-[0.9375rem] font-semibold tracking-[-0.015em] text-foreground",
        className
      )}
      {...props}
    />
  )
}

function SheetDescription({
  className,
  ...props
}: React.ComponentProps<typeof SheetPrimitive.Description>) {
  return (
    <SheetPrimitive.Description
      data-slot="sheet-description"
      className={cn("text-[0.8125rem] text-muted-foreground", className)}
      {...props}
    />
  )
}

export {
  Sheet,
  SheetTrigger,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetFooter,
  SheetTitle,
  SheetDescription,
}
