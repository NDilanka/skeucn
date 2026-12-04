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
        "group/calendar skeu-chassis skeu-grain rounded-2xl p-3.5 [--cell-size:--spacing(8)] [[data-slot=card-content]_&]:border-0! [[data-slot=card-content]_&]:bg-transparent! [[data-slot=card-content]_&]:bg-none! [[data-slot=card-content]_&]:shadow-none! [[data-slot=card-content]_&]:before:hidden [[data-slot=popover-content]_&]:border-0! [[data-slot=popover-content]_&]:bg-transparent! [[data-slot=popover-content]_&]:bg-none! [[data-slot=popover-content]_&]:shadow-none! [[data-slot=popover-content]_&]:before:hidden",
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
        month: cn("flex w-full flex-col gap-3.5", defaultClassNames.month),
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
          "skeu-well relative rounded-[8px] has-focus:skeu-well-focus",
          defaultClassNames.dropdown_root
        ),
        dropdown: cn(
          "absolute inset-0 opacity-0",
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
        weekdays: cn("skeu-seam-bottom flex pb-1.5", defaultClassNames.weekdays),
        weekday: cn(
          "flex-1 rounded-md font-mono text-[10.5px] font-medium tracking-[0.06em] uppercase text-muted-foreground select-none",
          defaultClassNames.weekday
        ),
        week: cn("mt-1.5 flex w-full", defaultClassNames.week),
        week_number_header: cn(
          "w-(--cell-size) select-none",
          defaultClassNames.week_number_header
        ),
        week_number: cn(
          "font-mono text-[11px] tabular-nums text-muted-foreground select-none",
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
          "relative isolate z-0 rounded-l-[7px] bg-black/[0.045] dark:bg-white/[0.05]",
          defaultClassNames.range_start
        ),
        range_middle: cn("rounded-none", defaultClassNames.range_middle),
        range_end: cn(
          "relative isolate z-0 rounded-r-[7px] bg-black/[0.045] dark:bg-white/[0.05]",
          defaultClassNames.range_end
        ),
        today: cn(
          "rounded-[7px] text-foreground data-[selected=true]:rounded-none",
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
  children,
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
      data-today={modifiers.today || undefined}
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
        "skeu-focus-halo relative flex aspect-square size-auto w-full min-w-(--cell-size) flex-col items-center justify-center gap-0.5 rounded-[7px] border-0 font-mono text-[0.78rem] leading-none font-normal tabular-nums",
        "hover:skeu-surface",
        "group-data-[focused=true]/day:relative group-data-[focused=true]/day:z-10",
        // Range middle continuous recessed CNC channel
        "data-[range-middle=true]:skeu-well data-[range-middle=true]:rounded-none data-[range-middle=true]:border-x-0 data-[range-middle=true]:text-foreground",
        // Selected / Range endpoints: sculpted anodized primary keycap
        "data-[selected-single=true]:skeu-keycap-primary data-[selected-single=true]:skeu-keycap-dish data-[selected-single=true]:font-semibold",
        "data-[range-start=true]:skeu-keycap-primary data-[range-start=true]:skeu-keycap-dish data-[range-start=true]:rounded-[7px] data-[range-start=true]:font-semibold",
        "data-[range-end=true]:skeu-keycap-primary data-[range-end=true]:skeu-keycap-dish data-[range-end=true]:rounded-[7px] data-[range-end=true]:font-semibold",
        "[&>span:not([data-slot=calendar-today-pip])]:text-xs [&>span:not([data-slot=calendar-today-pip])]:opacity-70",
        defaultClassNames.day,
        className
      )}
      {...props}
    >
      {children}
      {modifiers.today && (
        <span
          aria-hidden="true"
          data-slot="calendar-today-pip"
          className="skeu-led-orange pointer-events-none absolute bottom-1 left-1/2 size-[3.5px] -translate-x-1/2 rounded-full"
        />
      )}
    </Button>
  )
}

export { Calendar, CalendarDayButton }
