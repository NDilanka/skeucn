"use client"

import { cn } from "cn"
import { Separator as SeparatorPrimitive } from "react-aria-components"

function Separator({
  className,
  orientation = "horizontal",
  ...props
}: React.ComponentProps<typeof SeparatorPrimitive>) {
  return (
    <SeparatorPrimitive
      data-slot="separator"
      orientation={orientation}
      className={cn(
        "cn-separator block shrink-0 border-0 aria-[orientation=vertical]:self-stretch",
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
