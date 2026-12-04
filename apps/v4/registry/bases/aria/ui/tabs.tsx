"use client"

import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"
import {
  TabList as TabListPrimitive,
  TabPanel as TabPanelPrimitive,
  Tab as TabPrimitive,
  Tabs as TabsPrimitive,
} from "react-aria-components"

function Tabs({
  className,
  ...props
}: React.ComponentProps<typeof TabsPrimitive>) {
  return (
    <TabsPrimitive
      data-slot="tabs"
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
}: React.ComponentProps<typeof TabListPrimitive> &
  VariantProps<typeof tabsListVariants>) {
  return (
    <TabListPrimitive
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
}: React.ComponentProps<typeof TabPrimitive>) {
  return (
    <TabPrimitive
      data-slot="tabs-trigger"
      className={cn(
        "cn-tabs-trigger cn-tabs-trigger-aria relative inline-flex h-[calc(100%-1px)] flex-1 cursor-pointer items-center justify-center whitespace-nowrap outline-none select-none transition-[box-shadow,border-color,opacity,transform,color] duration-[180ms] ease-(--skeu-ease-tray) group-data-vertical/tabs:w-full group-data-vertical/tabs:justify-start focus-visible:z-20 disabled:pointer-events-none disabled:opacity-45 data-[disabled]:pointer-events-none data-[disabled]:opacity-45 [&_svg]:pointer-events-none [&_svg]:shrink-0",
        "group-data-[variant=line]/tabs-list:bg-transparent group-data-[variant=line]/tabs-list:data-selected:bg-transparent dark:group-data-[variant=line]/tabs-list:data-selected:bg-transparent",
        "after:pointer-events-none after:absolute after:rounded-full after:bg-(--skeu-accent) after:opacity-0 after:transition-opacity dark:after:bg-(--skeu-emerald) group-data-horizontal/tabs:after:inset-x-1 group-data-horizontal/tabs:after:-bottom-px group-data-horizontal/tabs:after:h-[2px] group-data-vertical/tabs:after:inset-y-1 group-data-vertical/tabs:after:-right-px group-data-vertical/tabs:after:w-[2px] group-data-[variant=line]/tabs-list:data-selected:after:opacity-100",
        // Curved concave inner folder fillet (variant="folder")
        "group-data-[variant=folder]/tabs-list:h-auto group-data-[variant=folder]/tabs-list:flex-col group-data-[variant=folder]/tabs-list:gap-1.5 group-data-[variant=folder]/tabs-list:rounded-none group-data-[variant=folder]/tabs-list:px-4 group-data-[variant=folder]/tabs-list:py-3.5 group-data-[variant=folder]/tabs-list:text-[13px] group-data-[variant=folder]/tabs-list:after:hidden",
        "group-data-[variant=folder]/tabs-list:data-selected:border-0 group-data-[variant=folder]/tabs-list:data-selected:bg-transparent! group-data-[variant=folder]/tabs-list:data-selected:bg-none! group-data-[variant=folder]/tabs-list:data-selected:shadow-none! group-data-[variant=folder]/tabs-list:data-selected:text-[#181A1F] dark:group-data-[variant=folder]/tabs-list:data-selected:text-[#F2F5F8]",
        "group-data-[variant=folder]/tabs-list:[&:not([data-selected])]:bg-(--skeu-well)",
        "group-data-[variant=folder]/tabs-list:[&:not([data-selected])]:text-[#494D56] group-data-[variant=folder]/tabs-list:[&:not([data-selected])]:hover:text-[#181A1F] dark:group-data-[variant=folder]/tabs-list:[&:not([data-selected])]:text-[#9CA2AE] dark:group-data-[variant=folder]/tabs-list:[&:not([data-selected])]:hover:text-[#F2F5F8]",
        "group-data-[variant=folder]/tabs-list:[&:not([data-selected])]:border-b group-data-[variant=folder]/tabs-list:[&:not([data-selected])]:border-black/[0.07] dark:group-data-[variant=folder]/tabs-list:[&:not([data-selected])]:border-white/[0.08]",
        "group-data-[variant=folder]/tabs-list:[&:not([data-selected])]:first:rounded-br-[12px] group-data-[variant=folder]/tabs-list:[&:not([data-selected])]:first:border-r group-data-[variant=folder]/tabs-list:[&:not([data-selected])]:first:shadow-[inset_-2px_-2px_6px_rgba(17,22,32,0.06)] dark:group-data-[variant=folder]/tabs-list:[&:not([data-selected])]:first:shadow-[inset_-3px_-3px_10px_rgba(0,0,0,0.55)]",
        "group-data-[variant=folder]/tabs-list:[&:not([data-selected])]:last:rounded-bl-[12px] group-data-[variant=folder]/tabs-list:[&:not([data-selected])]:last:border-l group-data-[variant=folder]/tabs-list:[&:not([data-selected])]:last:shadow-[inset_2px_-2px_6px_rgba(17,22,32,0.06)] dark:group-data-[variant=folder]/tabs-list:[&:not([data-selected])]:last:shadow-[inset_3px_-3px_10px_rgba(0,0,0,0.55)]",
        className
      )}
      {...props}
    />
  )
}

function TabsContent({
  className,
  ...props
}: React.ComponentProps<typeof TabPanelPrimitive>) {
  return (
    <TabPanelPrimitive
      data-slot="tabs-content"
      className={cn("cn-tabs-content flex-1 outline-none", className)}
      {...props}
    />
  )
}

export { Tabs, TabsList, TabsTrigger, TabsContent, tabsListVariants }
