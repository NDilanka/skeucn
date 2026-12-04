"use client"

import * as React from "react"
import { cn } from "cn"
import { Tooltip as TooltipPrimitive } from "radix-ui"

function TooltipProvider({
  delayDuration = 0,
  ...props
}: React.ComponentProps<typeof TooltipPrimitive.Provider>) {
  return (
    <TooltipPrimitive.Provider
      data-slot="tooltip-provider"
      delayDuration={delayDuration}
      {...props}
    />
  )
}

function Tooltip({
  ...props
}: React.ComponentProps<typeof TooltipPrimitive.Root>) {
  return <TooltipPrimitive.Root data-slot="tooltip" {...props} />
}

function TooltipTrigger({
  ...props
}: React.ComponentProps<typeof TooltipPrimitive.Trigger>) {
  return <TooltipPrimitive.Trigger data-slot="tooltip-trigger" {...props} />
}

function TooltipContent({
  className,
  sideOffset = 4,
  children,
  ...props
}: React.ComponentProps<typeof TooltipPrimitive.Content>) {
  return (
    <TooltipPrimitive.Portal>
      <TooltipPrimitive.Content
        data-slot="tooltip-content"
        sideOffset={sideOffset}
        className={cn(
          "group/tooltip z-50 inline-flex w-fit origin-(--radix-tooltip-content-transform-origin) animate-in items-center gap-1.5 rounded-[7px] border-0 px-2.5 py-1.5 text-xs font-medium tracking-[-0.005em] text-balance fade-in-0 zoom-in-95",
          // Precision micro-beveled inverted nameplate tag (graphite in Light, machined aluminum-slate in Dark)
          "bg-gradient-to-b from-[#343841] via-[#272A31] to-[#1E2026] text-[#F8F9FB]",
          "shadow-[inset_0_1px_0_rgba(255,255,255,0.20),inset_0_-1px_0_rgba(0,0,0,0.45),inset_0_0_0_1px_rgba(0,0,0,0.28),0_4px_12px_-2px_rgba(17,22,32,0.26)]",
          "dark:from-[#F2F5F9] dark:via-[#E6EBF2] dark:to-[#D8DEE8] dark:text-[#121418]",
          "dark:shadow-[inset_0_1px_0_rgba(255,255,255,1),inset_0_-1px_0_rgba(0,0,0,0.14),inset_0_0_0_1px_rgba(255,255,255,0.30),0_6px_16px_-3px_rgba(0,0,0,0.62)]",
          "has-data-[slot=kbd]:pr-1.5 **:data-[slot=kbd]:relative **:data-[slot=kbd]:isolate **:data-[slot=kbd]:z-50 **:data-[slot=kbd]:rounded-[4px]",
          "data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95",
          className
        )}
        {...props}
      >
        {children}
        <TooltipPrimitive.Arrow className="z-50 size-2.5 translate-y-[calc(-50%_-_2px)] rotate-45 rounded-[2px] bg-[#272A31] fill-[#272A31] group-data-[side=bottom]/tooltip:bg-[#343841] group-data-[side=bottom]/tooltip:fill-[#343841] group-data-[side=top]/tooltip:bg-[#1E2026] group-data-[side=top]/tooltip:fill-[#1E2026] dark:bg-[#E6EBF2] dark:fill-[#E6EBF2] dark:group-data-[side=bottom]/tooltip:bg-[#F2F5F9] dark:group-data-[side=bottom]/tooltip:fill-[#F2F5F9] dark:group-data-[side=top]/tooltip:bg-[#D8DEE8] dark:group-data-[side=top]/tooltip:fill-[#D8DEE8]" />
      </TooltipPrimitive.Content>
    </TooltipPrimitive.Portal>
  )
}

export { Tooltip, TooltipTrigger, TooltipContent, TooltipProvider }
