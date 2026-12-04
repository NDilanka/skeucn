"use client"

import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"

import { Button } from "@/registry/new-york-v4/ui/button"
import { Input } from "@/registry/new-york-v4/ui/input"
import { Textarea } from "@/registry/new-york-v4/ui/textarea"

function InputGroup({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="input-group"
      role="group"
      className={cn(
        "group/input-group skeu-well relative flex h-9 w-full min-w-0 items-center rounded-[9px] transition-[border-color,box-shadow,opacity] duration-150 outline-none has-[>textarea]:h-auto has-disabled:pointer-events-none has-disabled:opacity-50",
        // Variants based on alignment.
        "has-[>[data-align=inline-start]]:[&>input]:pl-2",
        "has-[>[data-align=inline-end]]:[&>input]:pr-2",
        "has-[>[data-align=block-start]]:h-auto has-[>[data-align=block-start]]:flex-col has-[>[data-align=block-start]]:[&>input]:pb-3",
        "has-[>[data-align=block-end]]:h-auto has-[>[data-align=block-end]]:flex-col has-[>[data-align=block-end]]:[&>input]:pt-3",
        // Focus state — unified CNC well illumination.
        "has-[[data-slot=input-group-control]:focus-visible]:skeu-well-focus",
        // Error state — unified crimson cavity tint (light & dark safe).
        "has-[[data-slot][aria-invalid=true]]:skeu-well-invalid has-[[data-slot][aria-invalid=true]:focus-visible]:ring-2 has-[[data-slot][aria-invalid=true]:focus-visible]:ring-destructive/25",
        className
      )}
      {...props}
    />
  )
}

const inputGroupAddonVariants = cva(
  "flex h-auto cursor-text items-center justify-center gap-2 py-1.5 text-[0.8125rem] font-medium text-muted-foreground select-none group-data-[disabled=true]/input-group:opacity-50 group-has-disabled/input-group:opacity-50 [&>kbd]:rounded-[5px] [&>svg:not([class*='size-'])]:size-4",
  {
    variants: {
      align: {
        "inline-start":
          "order-first pl-3 has-[>button]:ml-[-0.45rem] has-[>kbd]:ml-[-0.35rem] [.border-r]:border-[var(--skeu-seam-dark)] [.border-r]:pr-2.5",
        "inline-end":
          "order-last pr-3 has-[>button]:mr-[-0.45rem] has-[>kbd]:mr-[-0.35rem] [.border-l]:border-[var(--skeu-seam-dark)] [.border-l]:pl-2.5",
        "block-start":
          "order-first w-full justify-start px-3 pt-2.5 group-has-[>input]/input-group:pt-2 [.border-b]:border-[var(--skeu-seam-dark)] [.border-b]:pb-2.5 [.border-b]:shadow-[0_1px_0_var(--skeu-seam-light)]",
        "block-end":
          "order-last w-full justify-start px-3 pb-2.5 group-has-[>input]/input-group:pb-2 [.border-t]:border-[var(--skeu-seam-dark)] [.border-t]:pt-2.5 [.border-t]:shadow-[inset_0_1px_0_var(--skeu-seam-light)]",
      },
    },
    defaultVariants: {
      align: "inline-start",
    },
  }
)

function InputGroupAddon({
  className,
  align = "inline-start",
  ...props
}: React.ComponentProps<"div"> & VariantProps<typeof inputGroupAddonVariants>) {
  return (
    <div
      role="group"
      data-slot="input-group-addon"
      data-align={align}
      className={cn(inputGroupAddonVariants({ align }), className)}
      onClick={(e) => {
        if ((e.target as HTMLElement).closest("button")) {
          return
        }
        e.currentTarget.parentElement
          ?.querySelector<HTMLElement>("input, textarea")
          ?.focus()
      }}
      {...props}
    />
  )
}

const inputGroupButtonVariants = cva("flex items-center gap-2 text-xs", {
  variants: {
    size: {
      xs: "h-6 gap-1 rounded-[6px] px-2 has-[>svg]:px-2 [&>svg:not([class*='size-'])]:size-3.5",
      sm: "h-7 gap-1.5 rounded-[7px] px-2.5 has-[>svg]:px-2.5",
      "icon-xs": "size-6 rounded-[6px] p-0 has-[>svg]:p-0",
      "icon-sm": "size-7 rounded-[7px] p-0 has-[>svg]:p-0",
    },
  },
  defaultVariants: {
    size: "xs",
  },
})

function InputGroupButton({
  className,
  type = "button",
  variant = "ghost",
  size = "xs",
  ...props
}: Omit<React.ComponentProps<typeof Button>, "size"> &
  VariantProps<typeof inputGroupButtonVariants>) {
  return (
    <Button
      type={type}
      data-size={size}
      variant={variant}
      className={cn(inputGroupButtonVariants({ size }), className)}
      {...props}
    />
  )
}

function InputGroupText({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      className={cn(
        "flex items-center gap-2 font-mono text-[0.75rem] tracking-[0.01em] text-muted-foreground [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4",
        className
      )}
      {...props}
    />
  )
}

function InputGroupInput({
  className,
  ...props
}: React.ComponentProps<"input">) {
  return (
    <Input
      data-slot="input-group-control"
      className={cn(
        "h-full flex-1 rounded-none! border-0! bg-transparent! bg-none! shadow-none! ring-0! focus-visible:border-0! focus-visible:bg-transparent! focus-visible:bg-none! focus-visible:shadow-none! focus-visible:ring-0! aria-invalid:border-0! aria-invalid:bg-transparent! aria-invalid:bg-none! aria-invalid:shadow-none! aria-invalid:ring-0!",
        className
      )}
      {...props}
    />
  )
}

function InputGroupTextarea({
  className,
  ...props
}: React.ComponentProps<"textarea">) {
  return (
    <Textarea
      data-slot="input-group-control"
      className={cn(
        "flex-1 resize-none rounded-none! border-0! bg-transparent! bg-none! py-2.5 shadow-none! ring-0! focus-visible:border-0! focus-visible:bg-transparent! focus-visible:bg-none! focus-visible:shadow-none! focus-visible:ring-0! aria-invalid:border-0! aria-invalid:bg-transparent! aria-invalid:bg-none! aria-invalid:shadow-none! aria-invalid:ring-0!",
        className
      )}
      {...props}
    />
  )
}

export {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupText,
  InputGroupInput,
  InputGroupTextarea,
}
