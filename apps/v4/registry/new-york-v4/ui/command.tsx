"use client"

import * as React from "react"
import { Command as CommandPrimitive } from "cmdk"
import { cn } from "cn"
import { SearchIcon } from "lucide-react"

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/registry/new-york-v4/ui/dialog"

function Command({
  className,
  ...props
}: React.ComponentProps<typeof CommandPrimitive>) {
  return (
    <CommandPrimitive
      data-slot="command"
      className={cn(
        "flex h-full w-full flex-col overflow-hidden rounded-[12px] border text-popover-foreground",
        "border-black/[0.075] bg-gradient-to-b from-[#FFFFFF] via-[#F9FAFC] to-[#F3F4F7]",
        "shadow-[inset_0_1px_0_rgba(255,255,255,0.98),0_2px_6px_rgba(17,20,28,0.05),0_10px_24px_-6px_rgba(17,20,28,0.09)]",
        "dark:border-white/[0.085] dark:from-[#262B31] dark:via-[#21252A] dark:to-[#1C2024]",
        "dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_4px_12px_rgba(0,0,0,0.45),0_14px_32px_-8px_rgba(0,0,0,0.58)]",
        className
      )}
      {...props}
    />
  )
}

function CommandDialog({
  title = "Command Palette",
  description = "Search for a command to run...",
  children,
  className,
  showCloseButton = true,
  ...props
}: React.ComponentProps<typeof Dialog> & {
  title?: string
  description?: string
  className?: string
  showCloseButton?: boolean
}) {
  return (
    <Dialog {...props}>
      <DialogHeader className="sr-only">
        <DialogTitle>{title}</DialogTitle>
        <DialogDescription>{description}</DialogDescription>
      </DialogHeader>
      <DialogContent
        className={cn("overflow-hidden p-0", className)}
        showCloseButton={showCloseButton}
      >
        <Command className="rounded-none border-0 bg-transparent bg-none shadow-none dark:shadow-none [&_[cmdk-group-heading]]:px-2.5 [&_[cmdk-group-heading]]:font-medium [&_[cmdk-group-heading]]:text-muted-foreground [&_[cmdk-group]]:px-1.5 [&_[cmdk-group]:not([hidden])_~[cmdk-group]]:pt-0 [&_[cmdk-input-wrapper]_svg]:h-4 [&_[cmdk-input-wrapper]_svg]:w-4 [&_[cmdk-input]]:h-10 [&_[cmdk-item]]:px-2.5 [&_[cmdk-item]]:py-2.5 [&_[cmdk-item]_svg]:h-4 [&_[cmdk-item]_svg]:w-4">
          {children}
        </Command>
      </DialogContent>
    </Dialog>
  )
}

function CommandInput({
  className,
  ...props
}: React.ComponentProps<typeof CommandPrimitive.Input>) {
  return (
    <div
      data-slot="command-input-wrapper"
      className="border-b border-black/[0.06] p-2 dark:border-white/[0.07]"
    >
      <div
        className={cn(
          "flex h-9 items-center gap-2 rounded-[9px] border px-2.5 transition-[border-color,box-shadow] duration-150",
          "border-black/[0.065] bg-gradient-to-b from-[#EAECEF] to-[#F3F4F6]",
          "shadow-[inset_0_1.5px_2.5px_rgba(17,20,28,0.08),inset_0_0.5px_1px_rgba(17,20,28,0.04),0_1px_0_rgba(255,255,255,0.96)]",
          "dark:border-white/[0.06] dark:from-[#08090B] dark:via-[#0D0F13] dark:to-[#13161A]",
          "dark:shadow-[inset_0_2px_4.5px_rgba(0,0,0,0.80),inset_0_1px_1.5px_rgba(0,0,0,0.62),0_1px_0_rgba(255,255,255,0.07)]",
          "focus-within:border-black/[0.20] dark:focus-within:border-[#45C19F]/55"
        )}
      >
        <SearchIcon className="size-4 shrink-0 text-muted-foreground/75" />
        <CommandPrimitive.Input
          data-slot="command-input"
          className={cn(
            "flex h-9 w-full bg-transparent py-2 text-[0.8125rem] text-foreground outline-hidden placeholder:text-[#8A8C94] disabled:cursor-not-allowed disabled:opacity-50 dark:placeholder:text-[#787A80]",
            className
          )}
          {...props}
        />
      </div>
    </div>
  )
}

function CommandList({
  className,
  ...props
}: React.ComponentProps<typeof CommandPrimitive.List>) {
  return (
    <CommandPrimitive.List
      data-slot="command-list"
      className={cn(
        "max-h-[300px] scroll-py-1 overflow-x-hidden overflow-y-auto p-1",
        className
      )}
      {...props}
    />
  )
}

function CommandEmpty({
  ...props
}: React.ComponentProps<typeof CommandPrimitive.Empty>) {
  return (
    <CommandPrimitive.Empty
      data-slot="command-empty"
      className="py-6 text-center text-[0.8125rem] text-muted-foreground"
      {...props}
    />
  )
}

function CommandGroup({
  className,
  ...props
}: React.ComponentProps<typeof CommandPrimitive.Group>) {
  return (
    <CommandPrimitive.Group
      data-slot="command-group"
      className={cn(
        "overflow-hidden p-1 text-foreground [&_[cmdk-group-heading]]:px-2.5 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:text-[11px] [&_[cmdk-group-heading]]:font-medium [&_[cmdk-group-heading]]:tracking-[0.02em] [&_[cmdk-group-heading]]:text-muted-foreground",
        className
      )}
      {...props}
    />
  )
}

function CommandSeparator({
  className,
  ...props
}: React.ComponentProps<typeof CommandPrimitive.Separator>) {
  return (
    <CommandPrimitive.Separator
      data-slot="command-separator"
      className={cn(
        "-mx-1 my-1 h-px bg-black/[0.065] dark:bg-white/[0.075]",
        className
      )}
      {...props}
    />
  )
}

function CommandItem({
  className,
  ...props
}: React.ComponentProps<typeof CommandPrimitive.Item>) {
  return (
    <CommandPrimitive.Item
      data-slot="command-item"
      className={cn(
        "relative flex cursor-default items-center gap-2 rounded-[7px] px-2.5 py-1.5 text-[0.8125rem] transition-colors duration-100 outline-hidden select-none",
        "data-[disabled=true]:pointer-events-none data-[disabled=true]:opacity-45",
        "data-[selected=true]:bg-black/[0.055] data-[selected=true]:text-foreground dark:data-[selected=true]:bg-[#45C19F]/[0.12] dark:data-[selected=true]:text-[#F2F5F7]",
        "[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 [&_svg:not([class*='text-'])]:text-muted-foreground",
        className
      )}
      {...props}
    />
  )
}

function CommandShortcut({
  className,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="command-shortcut"
      className={cn(
        "ml-auto font-mono text-[11px] tracking-[0.06em] text-muted-foreground/80",
        className
      )}
      {...props}
    />
  )
}

export {
  Command,
  CommandDialog,
  CommandInput,
  CommandList,
  CommandEmpty,
  CommandGroup,
  CommandItem,
  CommandShortcut,
  CommandSeparator,
}
