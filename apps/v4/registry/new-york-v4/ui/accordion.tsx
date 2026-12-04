"use client"

import * as React from "react"
import { cn } from "cn"
import { ChevronDownIcon } from "lucide-react"
import { Accordion as AccordionPrimitive } from "radix-ui"

function Accordion({
  className,
  ...props
}: React.ComponentProps<typeof AccordionPrimitive.Root>) {
  return (
    <AccordionPrimitive.Root
      data-slot="accordion"
      className={cn("w-full", className)}
      {...props}
    />
  )
}

function AccordionItem({
  className,
  ...props
}: React.ComponentProps<typeof AccordionPrimitive.Item>) {
  return (
    <AccordionPrimitive.Item
      data-slot="accordion-item"
      className={cn("not-last:skeu-seam-bottom", className)}
      {...props}
    />
  )
}

function AccordionTrigger({
  className,
  children,
  ...props
}: React.ComponentProps<typeof AccordionPrimitive.Trigger>) {
  return (
    <AccordionPrimitive.Header className="flex">
      <AccordionPrimitive.Trigger
        data-slot="accordion-trigger"
        className={cn(
          "group/accordion-trigger skeu-focus-halo flex flex-1 cursor-pointer items-center justify-between gap-4 rounded-[9px] px-2 py-3.5 text-left text-[0.875rem] font-medium tracking-[-0.01em] text-foreground/90 transition-[box-shadow,opacity,transform,color] duration-150 outline-none hover:bg-black/[0.025] hover:text-foreground active:translate-y-[0.5px] disabled:pointer-events-none disabled:opacity-45 dark:hover:bg-white/[0.03]",
          className
        )}
        {...props}
      >
        {children}
        <span
          aria-hidden="true"
          data-slot="accordion-trigger-badge"
          className="skeu-surface ml-auto inline-flex size-6 shrink-0 items-center justify-center rounded-[6px] text-muted-foreground transition-[transform,box-shadow,color] duration-200 ease-(--skeu-ease-detent) group-data-[state=open]/accordion-trigger:text-(--skeu-accent) dark:group-data-[state=open]/accordion-trigger:text-(--skeu-emerald)"
        >
          <ChevronDownIcon className="pointer-events-none size-3.5 shrink-0 transition-transform duration-200 ease-(--skeu-ease-detent) group-data-[state=open]/accordion-trigger:rotate-180" />
        </span>
      </AccordionPrimitive.Trigger>
    </AccordionPrimitive.Header>
  )
}

function AccordionContent({
  className,
  children,
  ...props
}: React.ComponentProps<typeof AccordionPrimitive.Content>) {
  return (
    <AccordionPrimitive.Content
      data-slot="accordion-content"
      className="overflow-hidden text-[0.8125rem] leading-relaxed text-muted-foreground data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down"
      {...props}
    >
      <div
        className={cn(
          "skeu-well mx-0.5 mb-3 rounded-[9px] px-3.5 py-3 text-[0.8125rem] leading-relaxed text-muted-foreground",
          className
        )}
      >
        {children}
      </div>
    </AccordionPrimitive.Content>
  )
}

export { Accordion, AccordionItem, AccordionTrigger, AccordionContent }
