"use client"

import { Separator as SeparatorPrimitive } from "@base-ui/react/separator"
import { cn } from "cn"

function Separator({
  className,
  orientation = "horizontal",
  ...props
}: SeparatorPrimitive.Props) {
  return (
    <SeparatorPrimitive
      data-slot="separator"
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
