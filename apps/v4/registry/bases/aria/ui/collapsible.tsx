"use client"

import { cn } from "cn"
import {
  DisclosurePanel as CollapsibleContentPrimitive,
  Disclosure as CollapsiblePrimitive,
  Button as CollapsibleTriggerPrimitive,
  composeRenderProps,
  type ButtonProps,
  type DisclosurePanelProps,
  type DisclosureProps,
} from "react-aria-components"

function Collapsible({ className, ...props }: DisclosureProps) {
  return (
    <CollapsiblePrimitive
      data-slot="collapsible"
      className={composeRenderProps(className, (className) =>
        cn("cn-collapsible group/collapsible", className)
      )}
      {...props}
    />
  )
}

function CollapsibleTrigger({ className, ...props }: ButtonProps) {
  return (
    <CollapsibleTriggerPrimitive
      slot="trigger"
      data-slot="collapsible-trigger"
      className={composeRenderProps(className, (className) =>
        cn("cn-collapsible-trigger", className)
      )}
      {...props}
    />
  )
}

function CollapsibleContent({
  className,
  variant = "default",
  ...props
}: DisclosurePanelProps & {
  variant?: "default" | "cavity"
}) {
  return (
    <CollapsibleContentPrimitive
      data-slot="collapsible-content"
      data-variant={variant}
      className={composeRenderProps(className, (className) =>
        cn(
          "cn-collapsible-content",
          variant === "cavity" && "cn-collapsible-content-cavity",
          className
        )
      )}
      {...props}
    />
  )
}

export { Collapsible, CollapsibleTrigger, CollapsibleContent }
