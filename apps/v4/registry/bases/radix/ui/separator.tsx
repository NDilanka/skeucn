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
        "cn-separator shrink-0 data-vertical:self-stretch",
        orientation === "horizontal"
          ? "cn-separator-horizontal"
          : "cn-separator-vertical",
        className
      )}
      {...props}
    />
  )
}

export { Separator }
