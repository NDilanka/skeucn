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
  "cn-tabs-list group/tabs-list inline-flex w-fit items-center justify-center text-muted-foreground group-data-vertical/tabs:h-fit group-data-vertical/tabs:flex-col",
  {
    variants: {
      variant: {
        default: "cn-tabs-list-variant-default bg-muted",
        line: "cn-tabs-list-variant-line gap-1 bg-transparent",
        folder:
          "cn-tabs-list-variant-folder grid h-auto! w-full grid-cols-2 items-stretch gap-0 rounded-none! border-0 bg-[var(--skeu-panel)] p-0! shadow-none!",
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
        "cn-tabs-trigger relative inline-flex h-[calc(100%-1px)] flex-1 items-center justify-center whitespace-nowrap text-foreground/60 transition-[box-shadow,border-color,opacity,transform] duration-[180ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-data-vertical/tabs:w-full group-data-vertical/tabs:justify-start hover:text-foreground focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-1 focus-visible:outline-ring disabled:pointer-events-none disabled:opacity-50 dark:text-muted-foreground dark:hover:text-foreground [&_svg]:pointer-events-none [&_svg]:shrink-0",
        "group-data-[variant=line]/tabs-list:bg-transparent group-data-[variant=line]/tabs-list:data-active:bg-transparent dark:group-data-[variant=line]/tabs-list:data-active:border-transparent dark:group-data-[variant=line]/tabs-list:data-active:bg-transparent",
        "data-active:bg-background data-active:text-foreground dark:data-active:border-input dark:data-active:bg-input/30 dark:data-active:text-foreground",
        "after:absolute after:bg-foreground after:opacity-0 after:transition-opacity group-data-horizontal/tabs:after:inset-x-0 group-data-horizontal/tabs:after:bottom-[-5px] group-data-horizontal/tabs:after:h-0.5 group-data-vertical/tabs:after:inset-y-0 group-data-vertical/tabs:after:-right-1 group-data-vertical/tabs:after:w-0.5 group-data-[variant=line]/tabs-list:data-active:after:opacity-100",
        // Image 5 curved concave inner folder fillet (variant="folder")
        "group-data-[variant=folder]/tabs-list:h-auto group-data-[variant=folder]/tabs-list:flex-col group-data-[variant=folder]/tabs-list:gap-1.5 group-data-[variant=folder]/tabs-list:rounded-none group-data-[variant=folder]/tabs-list:px-4 group-data-[variant=folder]/tabs-list:py-3.5 group-data-[variant=folder]/tabs-list:text-[13px] group-data-[variant=folder]/tabs-list:after:hidden",
        "group-data-[variant=folder]/tabs-list:data-active:border-0 group-data-[variant=folder]/tabs-list:data-active:bg-transparent! group-data-[variant=folder]/tabs-list:data-active:shadow-none! group-data-[variant=folder]/tabs-list:data-active:text-[#1D1F23] dark:group-data-[variant=folder]/tabs-list:data-active:text-[#F2F5F7]",
        "group-data-[variant=folder]/tabs-list:[&:not([data-state=active])]:bg-[#E7E8EC] dark:group-data-[variant=folder]/tabs-list:[&:not([data-state=active])]:bg-[#101216]",
        "group-data-[variant=folder]/tabs-list:[&:not([data-state=active])]:text-[#686B72] group-data-[variant=folder]/tabs-list:[&:not([data-state=active])]:hover:text-[#1E2025] dark:group-data-[variant=folder]/tabs-list:[&:not([data-state=active])]:text-[#747880] dark:group-data-[variant=folder]/tabs-list:[&:not([data-state=active])]:hover:text-[#DCE0E5]",
        "group-data-[variant=folder]/tabs-list:[&:not([data-state=active])]:border-b group-data-[variant=folder]/tabs-list:[&:not([data-state=active])]:border-black/[0.065] dark:group-data-[variant=folder]/tabs-list:[&:not([data-state=active])]:border-white/[0.075]",
        "group-data-[variant=folder]/tabs-list:[&:not([data-state=active])]:first:rounded-br-[12px] group-data-[variant=folder]/tabs-list:[&:not([data-state=active])]:first:border-r group-data-[variant=folder]/tabs-list:[&:not([data-state=active])]:first:shadow-[inset_-2px_-2px_6px_rgba(17,20,28,0.045)] dark:group-data-[variant=folder]/tabs-list:[&:not([data-state=active])]:first:shadow-[inset_-3px_-3px_10px_rgba(0,0,0,0.48)]",
        "group-data-[variant=folder]/tabs-list:[&:not([data-state=active])]:last:rounded-bl-[12px] group-data-[variant=folder]/tabs-list:[&:not([data-state=active])]:last:border-l group-data-[variant=folder]/tabs-list:[&:not([data-state=active])]:last:shadow-[inset_2px_-2px_6px_rgba(17,20,28,0.045)] dark:group-data-[variant=folder]/tabs-list:[&:not([data-state=active])]:last:shadow-[inset_3px_-3px_10px_rgba(0,0,0,0.48)]",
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
