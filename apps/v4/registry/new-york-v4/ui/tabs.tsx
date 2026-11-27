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
      data-orientation={orientation}
      orientation={orientation}
      className={cn(
        "group/tabs flex gap-3 data-[orientation=horizontal]:flex-col",
        className
      )}
      {...props}
    />
  )
}

const tabsListVariants = cva(
  "group/tabs-list relative inline-flex items-center select-none",
  {
    variants: {
      variant: {
        // Airy borderless rounded-full recessed pill capsule
        default: [
          "w-fit rounded-full border-0 p-[3px] gap-0.5 text-muted-foreground",
          "bg-gradient-to-b from-[#DCDDE1] to-[#E5E6EA]",
          "shadow-[inset_0_1.5px_2.5px_rgba(17,20,28,0.10),inset_0_0_0_1px_rgba(17,20,28,0.05),0_1px_0_rgba(255,255,255,0.95)]",
          "dark:from-[#0C0E12] dark:to-[#12151A]",
          "dark:shadow-[inset_0_2px_4px_rgba(0,0,0,0.86),inset_0_0_0_1px_rgba(255,255,255,0.055),0_1px_0_rgba(255,255,255,0.055)]",
          "group-data-[orientation=vertical]/tabs:h-fit group-data-[orientation=vertical]/tabs:flex-col group-data-[orientation=vertical]/tabs:rounded-2xl",
        ].join(" "),
        // Minimal hairline underline variant
        line: [
          "w-fit gap-1 rounded-none border-b border-black/[0.07] bg-transparent p-0 text-muted-foreground",
          "dark:border-white/[0.08]",
          "group-data-[orientation=vertical]/tabs:flex-col group-data-[orientation=vertical]/tabs:border-r group-data-[orientation=vertical]/tabs:border-b-0",
        ].join(" "),
        // Seamless panel header with curved concave fillet on recessed inactive shelf
        folder: [
          "grid w-full grid-cols-2 items-stretch gap-0 rounded-none border-0 p-0",
          "bg-[var(--skeu-panel,#F8F8FA)] dark:bg-[var(--skeu-panel,#202427)]",
        ].join(" "),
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
        "relative inline-flex flex-1 cursor-pointer items-center justify-center gap-1.5 font-medium whitespace-nowrap outline-none select-none",
        "transition-[box-shadow,border-color,opacity,transform] duration-[180ms] ease-[cubic-bezier(0.16,1,0.3,1)]",
        "focus-visible:z-20 focus-visible:ring-2 focus-visible:ring-foreground/25 dark:focus-visible:ring-[#45C19F]/55",
        "disabled:pointer-events-none disabled:opacity-45",
        "group-data-[orientation=vertical]/tabs:w-full group-data-[orientation=vertical]/tabs:justify-start",
        "[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",

        // Variant: default (Borderless true rounded-full pill capsule)
        "group-data-[variant=default]/tabs-list:h-7 group-data-[variant=default]/tabs-list:rounded-full group-data-[variant=default]/tabs-list:border-0 group-data-[variant=default]/tabs-list:px-3.5 group-data-[variant=default]/tabs-list:text-[12px]",
        "group-data-[variant=default]/tabs-list:text-[#5F626A] group-data-[variant=default]/tabs-list:hover:text-[#1C1E22]",
        "dark:group-data-[variant=default]/tabs-list:text-[#7E828A] dark:group-data-[variant=default]/tabs-list:hover:text-[#E8EBEE]",
        // Active extruded satin pill (Light — single crisp inset rim, zero double-ring)
        "group-data-[variant=default]/tabs-list:data-[state=active]:bg-gradient-to-b group-data-[variant=default]/tabs-list:data-[state=active]:from-[#FFFFFF] group-data-[variant=default]/tabs-list:data-[state=active]:to-[#F1F2F6]",
        "group-data-[variant=default]/tabs-list:data-[state=active]:text-[#191B1F]",
        "group-data-[variant=default]/tabs-list:data-[state=active]:shadow-[inset_0_1px_0_rgba(255,255,255,1),inset_0_0_0_1px_rgba(17,20,28,0.055),0_1px_2px_rgba(17,20,28,0.10),0_3px_6px_-1px_rgba(17,20,28,0.06)]",
        // Active extruded satin pill (Dark — single crisp inset rim, zero double-ring)
        "dark:group-data-[variant=default]/tabs-list:data-[state=active]:from-[#2E333A] dark:group-data-[variant=default]/tabs-list:data-[state=active]:to-[#24282E]",
        "dark:group-data-[variant=default]/tabs-list:data-[state=active]:text-[#F4F6F8]",
        "dark:group-data-[variant=default]/tabs-list:data-[state=active]:shadow-[inset_0_1px_0_rgba(255,255,255,0.14),inset_0_0_0_1px_rgba(255,255,255,0.075),0_2px_6px_rgba(0,0,0,0.52)]",

        // Variant: line (Quiet machined underline)
        "group-data-[variant=line]/tabs-list:h-9 group-data-[variant=line]/tabs-list:rounded-none group-data-[variant=line]/tabs-list:border-0 group-data-[variant=line]/tabs-list:bg-transparent group-data-[variant=line]/tabs-list:px-3 group-data-[variant=line]/tabs-list:text-[0.8125rem] group-data-[variant=line]/tabs-list:text-muted-foreground group-data-[variant=line]/tabs-list:shadow-none group-data-[variant=line]/tabs-list:hover:text-foreground",
        "group-data-[variant=line]/tabs-list:data-[state=active]:text-foreground",
        "after:pointer-events-none after:absolute after:bg-foreground after:opacity-0 after:transition-opacity group-data-[orientation=horizontal]/tabs:after:inset-x-0 group-data-[orientation=horizontal]/tabs:after:-bottom-px group-data-[orientation=horizontal]/tabs:after:h-[1.5px] group-data-[orientation=vertical]/tabs:after:inset-y-0 group-data-[orientation=vertical]/tabs:after:-right-px group-data-[orientation=vertical]/tabs:after:w-[1.5px] group-data-[variant=line]/tabs-list:data-[state=active]:after:opacity-100",

        // Variant: folder (Curved concave fillet on recessed inactive tab)
        "group-data-[variant=folder]/tabs-list:flex-col group-data-[variant=folder]/tabs-list:gap-1.5 group-data-[variant=folder]/tabs-list:px-4 group-data-[variant=folder]/tabs-list:py-3.5 group-data-[variant=folder]/tabs-list:text-[13px]",
        // Active tab flows seamlessly into the panel body
        "group-data-[variant=folder]/tabs-list:data-[state=active]:border-0 group-data-[variant=folder]/tabs-list:data-[state=active]:bg-transparent group-data-[variant=folder]/tabs-list:data-[state=active]:shadow-none",
        "group-data-[variant=folder]/tabs-list:data-[state=active]:text-[#1D1F23] dark:group-data-[variant=folder]/tabs-list:data-[state=active]:text-[#F2F5F7]",
        // Inactive tab forms the recessed shelf curving cleanly away from the active tab
        "group-data-[variant=folder]/tabs-list:[&:not([data-state=active])]:bg-[#E7E8EC] dark:group-data-[variant=folder]/tabs-list:[&:not([data-state=active])]:bg-[#101216]",
        "group-data-[variant=folder]/tabs-list:[&:not([data-state=active])]:text-[#686B72] group-data-[variant=folder]/tabs-list:[&:not([data-state=active])]:hover:text-[#1E2025]",
        "dark:group-data-[variant=folder]/tabs-list:[&:not([data-state=active])]:text-[#747880] dark:group-data-[variant=folder]/tabs-list:[&:not([data-state=active])]:hover:text-[#DCE0E5]",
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
      className={cn("flex-1 text-sm outline-none", className)}
      {...props}
    />
  )
}

export { Tabs, TabsList, TabsTrigger, TabsContent, tabsListVariants }
