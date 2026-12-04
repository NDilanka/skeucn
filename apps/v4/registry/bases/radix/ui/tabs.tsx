"use client"

import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"
import { Tabs as TabsPrimitive } from "radix-ui"

function Tabs({
  className,
  orientation = "horizontal",
  ...props
}: React.ComponentProps<typeof TabsPrimitive.Root>) {
  return (
    <TabsPrimitive.Root
      data-slot="tabs"
      orientation={orientation}
      data-orientation={orientation}
      className={cn(
        "cn-tabs group/tabs flex data-horizontal:flex-col",
        className
      )}
      {...props}
    />
  )
}

const tabsListVariants = cva(
  "cn-tabs-list group/tabs-list relative inline-flex w-fit items-center justify-center text-muted-foreground select-none group-data-vertical/tabs:h-fit group-data-vertical/tabs:flex-col",
  {
    variants: {
      variant: {
        default: "cn-tabs-list-variant-default",
        line: "cn-tabs-list-variant-line",
        folder: "cn-tabs-list-variant-folder",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

function TabsList({
  className,
  variant = "default",
  ...props
}: React.ComponentProps<typeof TabsPrimitive.List> &
  VariantProps<typeof tabsListVariants>) {
  return (
    <TabsPrimitive.List
      data-slot="tabs-list"
      data-variant={variant}
      className={cn(tabsListVariants({ variant }), className)}
      {...props}
    />
  )
}

function TabsTrigger({
  className,
  ...props
}: React.ComponentProps<typeof TabsPrimitive.Trigger>) {
  return (
    <TabsPrimitive.Trigger
      data-slot="tabs-trigger"
      className={cn(
        "cn-tabs-trigger relative inline-flex h-[calc(100%-1px)] flex-1 items-center justify-center whitespace-nowrap outline-none select-none transition-[box-shadow,border-color,opacity,transform,color] duration-[180ms] ease-(--skeu-ease-tray) group-data-vertical/tabs:w-full group-data-vertical/tabs:justify-start focus-visible:z-20 disabled:pointer-events-none disabled:opacity-45 [&_svg]:pointer-events-none [&_svg]:shrink-0",
        "group-data-[variant=line]/tabs-list:bg-transparent group-data-[variant=line]/tabs-list:data-active:bg-transparent dark:group-data-[variant=line]/tabs-list:data-active:bg-transparent",
        "after:pointer-events-none after:absolute after:rounded-full after:bg-(--skeu-accent) after:opacity-0 after:transition-opacity dark:after:bg-(--skeu-emerald) group-data-horizontal/tabs:after:inset-x-1 group-data-horizontal/tabs:after:-bottom-px group-data-horizontal/tabs:after:h-[2px] group-data-vertical/tabs:after:inset-y-1 group-data-vertical/tabs:after:-right-px group-data-vertical/tabs:after:w-[2px] group-data-[variant=line]/tabs-list:data-active:after:opacity-100",
        // Curved concave inner folder fillet (variant="folder")
        "group-data-[variant=folder]/tabs-list:h-auto group-data-[variant=folder]/tabs-list:flex-col group-data-[variant=folder]/tabs-list:gap-1.5 group-data-[variant=folder]/tabs-list:rounded-none group-data-[variant=folder]/tabs-list:px-4 group-data-[variant=folder]/tabs-list:py-3.5 group-data-[variant=folder]/tabs-list:text-[13px] group-data-[variant=folder]/tabs-list:after:hidden",
        "group-data-[variant=folder]/tabs-list:data-active:border-0 group-data-[variant=folder]/tabs-list:data-active:bg-transparent! group-data-[variant=folder]/tabs-list:data-active:bg-none! group-data-[variant=folder]/tabs-list:data-active:shadow-none! group-data-[variant=folder]/tabs-list:data-active:text-[#181A1F] dark:group-data-[variant=folder]/tabs-list:data-active:text-[#F2F5F8]",
        "group-data-[variant=folder]/tabs-list:[&:not([data-state=active])]:bg-(--skeu-well)",
        "group-data-[variant=folder]/tabs-list:[&:not([data-state=active])]:text-[#494D56] group-data-[variant=folder]/tabs-list:[&:not([data-state=active])]:hover:text-[#181A1F] dark:group-data-[variant=folder]/tabs-list:[&:not([data-state=active])]:text-[#9CA2AE] dark:group-data-[variant=folder]/tabs-list:[&:not([data-state=active])]:hover:text-[#F2F5F8]",
        "group-data-[variant=folder]/tabs-list:[&:not([data-state=active])]:border-b group-data-[variant=folder]/tabs-list:[&:not([data-state=active])]:border-black/[0.07] dark:group-data-[variant=folder]/tabs-list:[&:not([data-state=active])]:border-white/[0.08]",
        "group-data-[variant=folder]/tabs-list:[&:not([data-state=active])]:first:rounded-br-[12px] group-data-[variant=folder]/tabs-list:[&:not([data-state=active])]:first:border-r group-data-[variant=folder]/tabs-list:[&:not([data-state=active])]:first:shadow-[inset_-2px_-2px_6px_rgba(17,22,32,0.06)] dark:group-data-[variant=folder]/tabs-list:[&:not([data-state=active])]:first:shadow-[inset_-3px_-3px_10px_rgba(0,0,0,0.55)]",
        "group-data-[variant=folder]/tabs-list:[&:not([data-state=active])]:last:rounded-bl-[12px] group-data-[variant=folder]/tabs-list:[&:not([data-state=active])]:last:border-l group-data-[variant=folder]/tabs-list:[&:not([data-state=active])]:last:shadow-[inset_2px_-2px_6px_rgba(17,22,32,0.06)] dark:group-data-[variant=folder]/tabs-list:[&:not([data-state=active])]:last:shadow-[inset_3px_-3px_10px_rgba(0,0,0,0.55)]",
        className
      )}
      {...props}
    />
  )
}

function TabsContent({
  className,
  ...props
}: React.ComponentProps<typeof TabsPrimitive.Content>) {
  return (
    <TabsPrimitive.Content
      data-slot="tabs-content"
      className={cn("cn-tabs-content flex-1 outline-none", className)}
      {...props}
    />
  )
}

export { Tabs, TabsList, TabsTrigger, TabsContent, tabsListVariants }
