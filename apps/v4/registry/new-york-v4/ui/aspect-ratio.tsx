"use client"

import * as React from "react"
import { cn } from "cn"
import { AspectRatio as AspectRatioPrimitive } from "radix-ui"

function AspectRatio({
  className,
  frame = "none",
  ...props
}: React.ComponentProps<typeof AspectRatioPrimitive.Root> & {
  frame?: "none" | "bezel" | "well"
}) {
  return (
    <AspectRatioPrimitive.Root
      data-slot="aspect-ratio"
      data-frame={frame}
      className={cn(
        "relative",
        frame === "bezel" && "skeu-bezel rounded-xl p-[2px]",
        frame === "well" && "skeu-well rounded-xl p-[2px]",
        className
      )}
      {...props}
    />
  )
}

export { AspectRatio }
