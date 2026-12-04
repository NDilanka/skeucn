"use client"

import * as React from "react"
import { cn } from "cn"

function ScrollArea({
  className,
  children,
  ...props
}: React.ComponentProps<"div">) {
  // Use native scrollbar-width and scrollbar-color to customize the scrollbar.
  return (
    <div
      data-slot="scroll-area"
      className={cn(
        "cn-scroll-area cn-scroll-area-aria relative overflow-auto outline-none",
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
}

export { ScrollArea }
