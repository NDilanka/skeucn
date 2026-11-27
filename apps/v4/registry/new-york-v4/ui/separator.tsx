"use client"

import * as React from "react"
import { cn } from "cn"
import { Separator as SeparatorPrimitive } from "radix-ui"

function Separator({
  className,
  orientation = "horizontal",
  decorative = true,
  ...props
}: React.ComponentProps<typeof SeparatorPrimitive.Root>) {
  return (
    <SeparatorPrimitive.Root
      data-slot="separator"
      decorative={decorative}
      orientation={orientation}
      className={cn(
        "shrink-0 bg-black/[0.08] dark:bg-white/[0.08]",
        "data-[orientation=horizontal]:h-px data-[orientation=horizontal]:w-full data-[orientation=horizontal]:shadow-[0_1px_0_rgba(255,255,255,0.75)] dark:data-[orientation=horizontal]:shadow-[0_1px_0_rgba(255,255,255,0.035)]",
        "data-[orientation=vertical]:h-full data-[orientation=vertical]:w-px data-[orientation=vertical]:shadow-[1px_0_0_rgba(255,255,255,0.75)] dark:data-[orientation=vertical]:shadow-[1px_0_0_rgba(255,255,255,0.035)]",
        className
      )}
      {...props}
    />
  )
}

export { Separator }
