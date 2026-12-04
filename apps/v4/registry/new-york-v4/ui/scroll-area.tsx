"use client"

import * as React from "react"
import { cn } from "cn"
import { ScrollArea as ScrollAreaPrimitive } from "radix-ui"

function ScrollArea({
  className,
  children,
  ...props
}: React.ComponentProps<typeof ScrollAreaPrimitive.Root>) {
  return (
    <ScrollAreaPrimitive.Root
      data-slot="scroll-area"
      className={cn("relative", className)}
      {...props}
    >
      <ScrollAreaPrimitive.Viewport
        data-slot="scroll-area-viewport"
        className="skeu-focus-halo size-full rounded-[inherit] transition-[box-shadow] outline-none"
      >
        {children}
      </ScrollAreaPrimitive.Viewport>
      <ScrollBar />
      <ScrollAreaPrimitive.Corner />
    </ScrollAreaPrimitive.Root>
  )
}

function ScrollBar({
  className,
  orientation = "vertical",
  ...props
}: React.ComponentProps<typeof ScrollAreaPrimitive.ScrollAreaScrollbar>) {
  return (
    <ScrollAreaPrimitive.ScrollAreaScrollbar
      data-slot="scroll-area-scrollbar"
      orientation={orientation}
      className={cn(
        "flex touch-none rounded-full bg-black/[0.045] p-[2px] shadow-[inset_0_0_2.5px_rgba(17,22,32,0.14)] transition-[opacity,box-shadow] select-none dark:bg-black/40 dark:shadow-[inset_0_0_3px_rgba(0,0,0,0.85)]",
        orientation === "vertical" && "h-full w-2.5",
        orientation === "horizontal" && "h-2.5 flex-col",
        className
      )}
      {...props}
    >
      <ScrollAreaPrimitive.ScrollAreaThumb
        data-slot="scroll-area-thumb"
        className={cn(
          "relative flex-1 rounded-full transition-[box-shadow,opacity] duration-150",
          "bg-gradient-to-b from-[#FFFFFF] via-[#EAECEF] to-[#D2D6DF] shadow-[inset_0_1px_0_rgba(255,255,255,0.95),inset_0_0_0_0.5px_rgba(17,22,32,0.16),0_1px_2px_rgba(17,22,32,0.20)] hover:from-[#FFFFFF] hover:to-[#DDE0E8]",
          "dark:from-[#4C5361] dark:via-[#3C424E] dark:to-[#2E333D] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.20),inset_0_0_0_0.5px_rgba(255,255,255,0.08),0_1px_3px_rgba(0,0,0,0.68)] dark:hover:from-[#575F6F] dark:hover:to-[#373D49]"
        )}
      />
    </ScrollAreaPrimitive.ScrollAreaScrollbar>
  )
}

export { ScrollArea, ScrollBar }
