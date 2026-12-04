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
        // Deep CNC-routed recessed selector bay
        default: [
          "skeu-well w-fit gap-0.5 rounded-full p-[3px] text-muted-foreground",
          "group-data-[orientation=vertical]/tabs:h-fit group-data-[orientation=vertical]/tabs:flex-col group-data-[orientation=vertical]/tabs:rounded-2xl",
        ].join(" "),
        // Hairline CNC parting seam underline rail
        line: [
          "w-fit gap-1 rounded-none border-b border-(--skeu-seam-dark) bg-transparent p-0 text-muted-foreground shadow-[0_1px_0_var(--skeu-seam-light)]",
          "group-data-[orientation=vertical]/tabs:flex-col group-data-[orientation=vertical]/tabs:border-r group-data-[orientation=vertical]/tabs:border-b-0 group-data-[orientation=vertical]/tabs:shadow-none",
        ].join(" "),
        // Seamless chassis header with curved concave fillet on recessed inactive shelf
        folder: [
          "grid w-full grid-cols-2 items-stretch gap-0 rounded-none border-0 p-0",
          "bg-(--skeu-panel)",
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
        "skeu-press skeu-focus-halo relative inline-flex flex-1 cursor-pointer items-center justify-center gap-1.5 font-medium whitespace-nowrap outline-none select-none",
        "transition-[box-shadow,border-color,opacity,transform,color] duration-[180ms] ease-(--skeu-ease-tray)",
        "focus-visible:z-20",
        "disabled:pointer-events-none disabled:opacity-45",
        "group-data-[orientation=vertical]/tabs:w-full group-data-[orientation=vertical]/tabs:justify-start",
        "[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-3.5",

        // Variant: default (Sculpted raised satin pill inside recessed bay)
        "group-data-[variant=default]/tabs-list:h-7 group-data-[variant=default]/tabs-list:rounded-full group-data-[variant=default]/tabs-list:border-0 group-data-[variant=default]/tabs-list:px-3.5 group-data-[variant=default]/tabs-list:text-[12px]",
        "group-data-[variant=default]/tabs-list:text-[#494D56] group-data-[variant=default]/tabs-list:hover:text-[#181A1F]",
        "dark:group-data-[variant=default]/tabs-list:text-[#9CA2AE] dark:group-data-[variant=default]/tabs-list:hover:text-[#F2F5F8]",
        "group-data-[variant=default]/tabs-list:data-[state=active]:skeu-surface group-data-[variant=default]/tabs-list:data-[state=active]:text-[#181A1F] dark:group-data-[variant=default]/tabs-list:data-[state=active]:text-[#F4F6F8]",

        // Variant: line (Optical 2px light-pipe indicator on CNC seam)
        "group-data-[variant=line]/tabs-list:h-9 group-data-[variant=line]/tabs-list:rounded-none group-data-[variant=line]/tabs-list:border-0 group-data-[variant=line]/tabs-list:bg-transparent group-data-[variant=line]/tabs-list:px-3 group-data-[variant=line]/tabs-list:text-[0.8125rem] group-data-[variant=line]/tabs-list:text-[#494D56] group-data-[variant=line]/tabs-list:shadow-none group-data-[variant=line]/tabs-list:hover:text-foreground dark:group-data-[variant=line]/tabs-list:text-[#9CA2AE]",
        "group-data-[variant=line]/tabs-list:data-[state=active]:text-foreground",
        "after:pointer-events-none after:absolute after:rounded-full after:bg-(--skeu-accent) after:opacity-0 after:shadow-[0_0_8px_var(--skeu-focus-bloom)] after:transition-opacity dark:after:bg-(--skeu-emerald) group-data-[orientation=horizontal]/tabs:after:inset-x-1 group-data-[orientation=horizontal]/tabs:after:-bottom-px group-data-[orientation=horizontal]/tabs:after:h-[2px] group-data-[orientation=vertical]/tabs:after:inset-y-1 group-data-[orientation=vertical]/tabs:after:-right-px group-data-[orientation=vertical]/tabs:after:w-[2px] group-data-[variant=line]/tabs-list:data-[state=active]:after:opacity-100",

        // Variant: folder (Curved concave fillet on recessed inactive tab)
        "group-data-[variant=folder]/tabs-list:flex-col group-data-[variant=folder]/tabs-list:gap-1.5 group-data-[variant=folder]/tabs-list:rounded-none group-data-[variant=folder]/tabs-list:px-4 group-data-[variant=folder]/tabs-list:py-3.5 group-data-[variant=folder]/tabs-list:text-[13px] group-data-[variant=folder]/tabs-list:after:hidden",
        "group-data-[variant=folder]/tabs-list:data-[state=active]:border-0 group-data-[variant=folder]/tabs-list:data-[state=active]:bg-transparent group-data-[variant=folder]/tabs-list:data-[state=active]:shadow-none",
        "group-data-[variant=folder]/tabs-list:data-[state=active]:text-[#181A1F] dark:group-data-[variant=folder]/tabs-list:data-[state=active]:text-[#F2F5F8]",
        "group-data-[variant=folder]/tabs-list:[&:not([data-state=active])]:bg-(--skeu-well)",
        "group-data-[variant=folder]/tabs-list:[&:not([data-state=active])]:text-[#494D56] group-data-[variant=folder]/tabs-list:[&:not([data-state=active])]:hover:text-[#181A1F]",
        "dark:group-data-[variant=folder]/tabs-list:[&:not([data-state=active])]:text-[#9CA2AE] dark:group-data-[variant=folder]/tabs-list:[&:not([data-state=active])]:hover:text-[#F2F5F8]",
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
      className={cn("flex-1 text-sm outline-none", className)}
      {...props}
    />
  )
}

export { Tabs, TabsList, TabsTrigger, TabsContent, tabsListVariants }
