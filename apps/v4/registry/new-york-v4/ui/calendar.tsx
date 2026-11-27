"use client"

import * as React from "react"
import { cn } from "cn"
import {
  ChevronDownIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
} from "lucide-react"
import {
  DayPicker,
  getDefaultClassNames,
  type DayButton,
} from "react-day-picker"

import { Button, buttonVariants } from "@/registry/new-york-v4/ui/button"

function Calendar({
  className,
  classNames,
  showOutsideDays = true,
  captionLayout = "label",
  buttonVariant = "secondary",
  formatters,
  components,
  ...props
}: React.ComponentProps<typeof DayPicker> & {
  buttonVariant?: React.ComponentProps<typeof Button>["variant"]
}) {
  const defaultClassNames = getDefaultClassNames()

  return (
    <DayPicker
      showOutsideDays={showOutsideDays}
      className={cn(
        "group/calendar skeu-chassis rounded-2xl p-3.5 [--cell-size:--spacing(8)] [[data-slot=card-content]_&]:border-0 [[data-slot=card-content]_&]:bg-transparent [[data-slot=card-content]_&]:bg-none [[data-slot=card-content]_&]:shadow-none [[data-slot=popover-content]_&]:border-0 [[data-slot=popover-content]_&]:bg-transparent [[data-slot=popover-content]_&]:bg-none [[data-slot=popover-content]_&]:shadow-none",
        String.raw`rtl:**:[.rdp-button\_next>svg]:rotate-180`,
        String.raw`rtl:**:[.rdp-button\_previous>svg]:rotate-180`,
        className
      )}
      captionLayout={captionLayout}
      formatters={{
        formatMonthDropdown: (date) =>
          date.toLocaleString("default", { month: "short" }),
        ...formatters,
      }}
      classNames={{
        root: cn("w-fit", defaultClassNames.root),
        months: cn(
          "relative flex flex-col gap-4 md:flex-row",
          defaultClassNames.months
        ),
        month: cn("flex w-full flex-col gap-4", defaultClassNames.month),
        nav: cn(
          "absolute inset-x-0 top-0 flex w-full items-center justify-between gap-1",
          defaultClassNames.nav
        ),
        button_previous: cn(
          buttonVariants({ variant: buttonVariant }),
          "size-(--cell-size) rounded-[7px] p-0 select-none aria-disabled:opacity-45",
          defaultClassNames.button_previous
        ),
        button_next: cn(
          buttonVariants({ variant: buttonVariant }),
          "size-(--cell-size) rounded-[7px] p-0 select-none aria-disabled:opacity-45",
          defaultClassNames.button_next
        ),
        month_caption: cn(
          "flex h-(--cell-size) w-full items-center justify-center px-(--cell-size)",
          defaultClassNames.month_caption
        ),
        dropdowns: cn(
          "flex h-(--cell-size) w-full items-center justify-center gap-1.5 text-sm font-medium",
          defaultClassNames.dropdowns
        ),
        dropdown_root: cn(
          "relative rounded-[8px] border border-black/[0.065] bg-gradient-to-b from-[#EAECEF] to-[#F3F4F6] shadow-[inset_0_1.5px_2.5px_rgba(17,20,28,0.075),0_1px_0_rgba(255,255,255,0.95)] has-focus:border-black/[0.22] has-focus:ring-2 has-focus:ring-ring/25 dark:border-white/[0.06] dark:from-[#08090B] dark:to-[#13161A] dark:shadow-[inset_0_2px_4px_rgba(0,0,0,0.78),0_1px_0_rgba(255,255,255,0.06)] dark:has-focus:border-[#45C19F]/60",
          defaultClassNames.dropdown_root
        ),
        dropdown: cn(
          "absolute inset-0 bg-popover opacity-0",
          defaultClassNames.dropdown
        ),
        caption_label: cn(
          "font-medium tracking-[-0.01em] select-none",
          captionLayout === "label"
            ? "text-[0.875rem]"
            : "flex h-8 items-center gap-1 rounded-md pr-1 pl-2 text-sm [&>svg]:size-3.5 [&>svg]:text-muted-foreground",
          defaultClassNames.caption_label
        ),
        month_grid: cn("w-full border-collapse", defaultClassNames.month_grid),
        weekdays: cn("flex", defaultClassNames.weekdays),
        weekday: cn(
          "flex-1 rounded-md text-[0.75rem] font-medium text-muted-foreground select-none",
          defaultClassNames.weekday
        ),
        week: cn("mt-1.5 flex w-full", defaultClassNames.week),
        week_number_header: cn(
          "w-(--cell-size) select-none",
          defaultClassNames.week_number_header
        ),
        week_number: cn(
          "text-[0.75rem] text-muted-foreground select-none",
          defaultClassNames.week_number
        ),
        day: cn(
          "group/day relative aspect-square h-full w-full p-0 text-center select-none [&:last-child[data-selected=true]_button]:rounded-r-[7px]",
          props.showWeekNumber
            ? "[&:nth-child(2)[data-selected=true]_button]:rounded-l-[7px]"
            : "[&:first-child[data-selected=true]_button]:rounded-l-[7px]",
          defaultClassNames.day
        ),
        range_start: cn(
          "rounded-l-[7px] bg-black/[0.05] dark:bg-white/[0.07]",
          defaultClassNames.range_start
        ),
        range_middle: cn("rounded-none", defaultClassNames.range_middle),
        range_end: cn(
          "rounded-r-[7px] bg-black/[0.05] dark:bg-white/[0.07]",
          defaultClassNames.range_end
        ),
        today: cn(
          "rounded-[7px] bg-black/[0.045] text-foreground shadow-[inset_0_1px_2px_rgba(17,20,28,0.08),0_1px_0_rgba(255,255,255,0.88)] data-[selected=true]:rounded-none data-[selected=true]:shadow-none dark:bg-white/[0.06] dark:shadow-[inset_0_1.5px_2.5px_rgba(0,0,0,0.58),0_1px_0_rgba(255,255,255,0.05)]",
          defaultClassNames.today
        ),
        outside: cn(
          "text-muted-foreground/70 aria-selected:text-muted-foreground",
          defaultClassNames.outside
        ),
        disabled: cn(
          "text-muted-foreground opacity-45",
          defaultClassNames.disabled
        ),
        hidden: cn("invisible", defaultClassNames.hidden),
        ...classNames,
      }}
      components={{
        Root: ({ className, rootRef, ...props }) => {
          return (
            <div
              data-slot="calendar"
              ref={rootRef}
              className={cn(className)}
              {...props}
            />
          )
        },
        Chevron: ({ className, orientation, ...props }) => {
          if (orientation === "left") {
            return (
              <ChevronLeftIcon className={cn("size-4", className)} {...props} />
            )
          }

          if (orientation === "right") {
            return (
              <ChevronRightIcon
                className={cn("size-4", className)}
                {...props}
              />
            )
          }

          return (
            <ChevronDownIcon className={cn("size-4", className)} {...props} />
          )
        },
        DayButton: CalendarDayButton,
        WeekNumber: ({ children, ...props }) => {
          return (
            <td {...props}>
              <div className="flex size-(--cell-size) items-center justify-center text-center">
                {children}
              </div>
            </td>
          )
        },
        ...components,
      }}
      {...props}
    />
  )
}

function CalendarDayButton({
  className,
  day,
  modifiers,
  ...props
}: React.ComponentProps<typeof DayButton>) {
  const defaultClassNames = getDefaultClassNames()

  const ref = React.useRef<HTMLButtonElement>(null)
  React.useEffect(() => {
    if (modifiers.focused) ref.current?.focus()
  }, [modifiers.focused])

  return (
    <Button
      ref={ref}
      variant="ghost"
      size="icon"
      data-day={day.date.toLocaleDateString()}
      data-selected-single={
        modifiers.selected &&
        !modifiers.range_start &&
        !modifiers.range_end &&
        !modifiers.range_middle
      }
      data-range-start={modifiers.range_start}
      data-range-end={modifiers.range_end}
      data-range-middle={modifiers.range_middle}
      className={cn(
        "flex aspect-square size-auto w-full min-w-(--cell-size) flex-col gap-1 rounded-[7px] border-0 leading-none font-normal",
        "group-data-[focused=true]/day:relative group-data-[focused=true]/day:z-10 group-data-[focused=true]/day:ring-2 group-data-[focused=true]/day:ring-ring/45",
        // Range middle calm surface
        "data-[range-middle=true]:rounded-none data-[range-middle=true]:bg-black/[0.045] data-[range-middle=true]:text-foreground dark:data-[range-middle=true]:bg-white/[0.065]",
        // Selected / Range endpoints: borderless raised solid keycap (zero double-outline)
        "data-[selected-single=true]:bg-gradient-to-b data-[selected-single=true]:from-[#3B3E46] data-[selected-single=true]:via-[#2C2F36] data-[selected-single=true]:to-[#1F2127] data-[selected-single=true]:font-medium data-[selected-single=true]:text-[#F8F9FA] data-[selected-single=true]:shadow-[inset_0_1px_0.5px_rgba(255,255,255,0.19),inset_0_-1.5px_1px_rgba(0,0,0,0.44),inset_0_0_0_1px_rgba(0,0,0,0.24),0_1px_2px_rgba(17,20,28,0.20),0_3px_8px_-2px_rgba(17,20,28,0.16)]",
        "dark:data-[selected-single=true]:from-[#EFF2F6] dark:data-[selected-single=true]:via-[#E3E7ED] dark:data-[selected-single=true]:to-[#D5DAE2] dark:data-[selected-single=true]:text-[#14161A] dark:data-[selected-single=true]:shadow-[inset_0_1px_0_rgba(255,255,255,0.95),inset_0_-1.5px_1px_rgba(0,0,0,0.14),inset_0_0_0_1px_rgba(255,255,255,0.22),0_1.5px_3px_rgba(0,0,0,0.48)]",
        "data-[range-start=true]:rounded-[7px] data-[range-start=true]:bg-gradient-to-b data-[range-start=true]:from-[#3B3E46] data-[range-start=true]:via-[#2C2F36] data-[range-start=true]:to-[#1F2127] data-[range-start=true]:font-medium data-[range-start=true]:text-[#F8F9FA] data-[range-start=true]:shadow-[inset_0_1px_0.5px_rgba(255,255,255,0.19),inset_0_-1.5px_1px_rgba(0,0,0,0.44),inset_0_0_0_1px_rgba(0,0,0,0.24),0_1px_2px_rgba(17,20,28,0.20)]",
        "dark:data-[range-start=true]:from-[#EFF2F6] dark:data-[range-start=true]:via-[#E3E7ED] dark:data-[range-start=true]:to-[#D5DAE2] dark:data-[range-start=true]:text-[#14161A] dark:data-[range-start=true]:shadow-[inset_0_1px_0_rgba(255,255,255,0.95),inset_0_-1.5px_1px_rgba(0,0,0,0.14),0_1.5px_3px_rgba(0,0,0,0.48)]",
        "data-[range-end=true]:rounded-[7px] data-[range-end=true]:bg-gradient-to-b data-[range-end=true]:from-[#3B3E46] data-[range-end=true]:via-[#2C2F36] data-[range-end=true]:to-[#1F2127] data-[range-end=true]:font-medium data-[range-end=true]:text-[#F8F9FA] data-[range-end=true]:shadow-[inset_0_1px_0.5px_rgba(255,255,255,0.19),inset_0_-1.5px_1px_rgba(0,0,0,0.44),inset_0_0_0_1px_rgba(0,0,0,0.24),0_1px_2px_rgba(17,20,28,0.20)]",
        "dark:data-[range-end=true]:from-[#EFF2F6] dark:data-[range-end=true]:via-[#E3E7ED] dark:data-[range-end=true]:to-[#D5DAE2] dark:data-[range-end=true]:text-[#14161A] dark:data-[range-end=true]:shadow-[inset_0_1px_0_rgba(255,255,255,0.95),inset_0_-1.5px_1px_rgba(0,0,0,0.14),0_1.5px_3px_rgba(0,0,0,0.48)]",
        "[&>span]:text-xs [&>span]:opacity-70",
        defaultClassNames.day,
        className
      )}
      {...props}
    />
  )
}

export { Calendar, CalendarDayButton }
