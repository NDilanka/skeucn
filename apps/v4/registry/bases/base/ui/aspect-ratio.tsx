import * as React from "react"
import { cn } from "cn"

function AspectRatio({
  ratio,
  className,
  style,
  frame = "none",
  ...props
}: React.ComponentProps<"div"> & {
  ratio: number
  frame?: "none" | "bezel" | "well"
}) {
  return (
    <div
      data-slot="aspect-ratio"
      data-frame={frame}
      style={
        {
          "--ratio": ratio,
          ...style,
        } as React.CSSProperties
      }
      className={cn(
        "cn-aspect-ratio relative aspect-(--ratio)",
        frame === "bezel" && "cn-aspect-ratio-frame-bezel",
        frame === "well" && "cn-aspect-ratio-frame-well",
        className
      )}
      {...props}
    />
  )
}

export { AspectRatio }
