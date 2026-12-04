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
        "cn-aspect-ratio relative",
        frame === "bezel" && "cn-aspect-ratio-frame-bezel",
        frame === "well" && "cn-aspect-ratio-frame-well",
        className
      )}
      {...props}
    />
  )
}

export { AspectRatio }
