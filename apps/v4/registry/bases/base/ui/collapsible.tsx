"use client"

import { Collapsible as CollapsiblePrimitive } from "@base-ui/react/collapsible"
import { cn } from "cn"

function Collapsible({ className, ...props }: CollapsiblePrimitive.Root.Props) {
  return (
    <CollapsiblePrimitive.Root
      data-slot="collapsible"
      className={
        typeof className === "function"
          ? (state) => cn("cn-collapsible group/collapsible", className(state))
          : cn("cn-collapsible group/collapsible", className)
      }
      {...props}
    />
  )
}

function CollapsibleTrigger({
  className,
  ...props
}: CollapsiblePrimitive.Trigger.Props) {
  return (
    <CollapsiblePrimitive.Trigger
      data-slot="collapsible-trigger"
      className={
        typeof className === "function"
          ? (state) => cn("cn-collapsible-trigger", className(state))
          : cn("cn-collapsible-trigger", className)
      }
      {...props}
    />
  )
}

function CollapsibleContent({
  className,
  variant = "default",
  ...props
}: CollapsiblePrimitive.Panel.Props & {
  variant?: "default" | "cavity"
}) {
  return (
    <CollapsiblePrimitive.Panel
      data-slot="collapsible-content"
      data-variant={variant}
      className={
        typeof className === "function"
          ? (state) =>
              cn(
                "cn-collapsible-content",
                variant === "cavity" && "cn-collapsible-content-cavity",
                className(state)
              )
          : cn(
              "cn-collapsible-content",
              variant === "cavity" && "cn-collapsible-content-cavity",
              className
            )
      }
      {...props}
    />
  )
}

export { Collapsible, CollapsibleTrigger, CollapsibleContent }
