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
        "group/input-group relative flex w-full items-center rounded-[9px] border transition-[border-color,box-shadow] duration-150 outline-none",
        "h-9 min-w-0 has-[>textarea]:h-auto",
        // Exact machined debossed well craft matching Input
        "border-black/[0.065] bg-gradient-to-b from-[#EAECEF] to-[#F3F4F6]",
        "shadow-[inset_0_1.5px_2.5px_rgba(17,20,28,0.08),inset_0_0.5px_1px_rgba(17,20,28,0.04),0_1px_0_rgba(255,255,255,0.98)]",
        "dark:border-white/[0.06] dark:from-[#08090B] dark:via-[#0D0F13] dark:to-[#13161A]",
        "dark:shadow-[inset_0_2px_4.5px_rgba(0,0,0,0.80),inset_0_1px_1.5px_rgba(0,0,0,0.62),0_1px_0_rgba(255,255,255,0.07)]",

        // Variants based on alignment.
        "has-[>[data-align=inline-start]]:[&>input]:pl-2",
        "has-[>[data-align=inline-end]]:[&>input]:pr-2",
        "has-[>[data-align=block-start]]:h-auto has-[>[data-align=block-start]]:flex-col has-[>[data-align=block-start]]:[&>input]:pb-3",
        "has-[>[data-align=block-end]]:h-auto has-[>[data-align=block-end]]:flex-col has-[>[data-align=block-end]]:[&>input]:pt-3",

        // Focus state.
        "has-[[data-slot=input-group-control]:focus-visible]:border-black/[0.22] has-[[data-slot=input-group-control]:focus-visible]:bg-[#F7F8FA] has-[[data-slot=input-group-control]:focus-visible]:bg-none has-[[data-slot=input-group-control]:focus-visible]:shadow-[inset_0_1px_2px_rgba(17,20,28,0.05),0_0_0_2px_rgba(17,20,28,0.06)]",
        "dark:has-[[data-slot=input-group-control]:focus-visible]:border-[#45C19F]/60 dark:has-[[data-slot=input-group-control]:focus-visible]:bg-gradient-to-b dark:has-[[data-slot=input-group-control]:focus-visible]:from-[#08090B] dark:has-[[data-slot=input-group-control]:focus-visible]:via-[#0D0F13] dark:has-[[data-slot=input-group-control]:focus-visible]:to-[#13161A] dark:has-[[data-slot=input-group-control]:focus-visible]:shadow-[inset_0_2px_4.5px_rgba(0,0,0,0.80),0_0_0_1.5px_rgba(69,193,159,0.20)]",

        // Error state.
        "has-[[data-slot][aria-invalid=true]]:border-[#C44545]/45 has-[[data-slot][aria-invalid=true]]:from-[#EFE7E8] has-[[data-slot][aria-invalid=true]]:to-[#F5EFEF] has-[[data-slot][aria-invalid=true]]:shadow-[inset_0_1.5px_3px_rgba(150,38,38,0.09),0_1px_0_rgba(255,255,255,0.94)]",
        "dark:has-[[data-slot][aria-invalid=true]]:border-[#D45555]/45 dark:has-[[data-slot][aria-invalid=true]]:from-[#150D0E] dark:has-[[data-slot][aria-invalid=true]]:via-[#171011] dark:has-[[data-slot][aria-invalid=true]]:to-[#1B1416] dark:has-[[data-slot][aria-invalid=true]]:shadow-[inset_0_2px_4.5px_rgba(0,0,0,0.82),0_1px_0_rgba(255,255,255,0.05)]",

        className
      )}
      {...props}
    />
  )
}

const inputGroupAddonVariants = cva(
  "flex h-auto cursor-text items-center justify-center gap-2 py-1.5 text-[0.8125rem] font-medium text-muted-foreground select-none group-data-[disabled=true]/input-group:opacity-50 [&>kbd]:rounded-[5px] [&>svg:not([class*='size-'])]:size-4",
  {
    variants: {
      align: {
        "inline-start":
          "order-first pl-3 has-[>button]:ml-[-0.45rem] has-[>kbd]:ml-[-0.35rem]",
        "inline-end":
          "order-last pr-3 has-[>button]:mr-[-0.45rem] has-[>kbd]:mr-[-0.35rem]",
        "block-start":
          "order-first w-full justify-start px-3 pt-3 group-has-[>input]/input-group:pt-2.5 [.border-b]:pb-3",
        "block-end":
          "order-last w-full justify-start px-3 pb-3 group-has-[>input]/input-group:pb-2.5 [.border-t]:pt-3",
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
        e.currentTarget.parentElement?.querySelector("input")?.focus()
      }}
      {...props}
    />
  )
}

const inputGroupButtonVariants = cva(
  "flex items-center gap-2 text-xs shadow-none",
  {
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
  }
)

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
        "flex items-center gap-2 text-[0.8125rem] text-muted-foreground [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4",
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
        "flex-1 rounded-none border-0 bg-transparent bg-none shadow-none focus-visible:border-transparent focus-visible:bg-transparent focus-visible:bg-none focus-visible:shadow-none focus-visible:ring-0 aria-invalid:bg-transparent aria-invalid:bg-none aria-invalid:shadow-none dark:bg-transparent dark:bg-none dark:shadow-none dark:focus-visible:bg-transparent dark:focus-visible:bg-none dark:focus-visible:shadow-none",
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
        "flex-1 resize-none rounded-none border-0 bg-transparent bg-none py-3 shadow-none focus-visible:border-transparent focus-visible:bg-transparent focus-visible:bg-none focus-visible:shadow-none focus-visible:ring-0 aria-invalid:bg-transparent aria-invalid:bg-none aria-invalid:shadow-none dark:bg-transparent dark:bg-none dark:shadow-none dark:focus-visible:bg-transparent dark:focus-visible:bg-none dark:focus-visible:shadow-none",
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
