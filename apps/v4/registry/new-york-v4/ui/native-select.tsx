import * as React from "react"
import { cn } from "cn"
import { ChevronDownIcon } from "lucide-react"

function NativeSelect({
  className,
  size = "default",
  ...props
}: Omit<React.ComponentProps<"select">, "size"> & { size?: "sm" | "default" }) {
  return (
    <div
      className="group/native-select relative w-fit has-[select:disabled]:opacity-50"
      data-slot="native-select-wrapper"
      data-size={size}
    >
      <select
        data-slot="native-select"
        data-size={size}
        className={cn(
          "skeu-well h-9 w-full min-w-0 appearance-none rounded-[9px] px-3 py-1.5 pr-9 text-[0.8125rem] font-normal text-foreground transition-[border-color,box-shadow,opacity] duration-150 outline-none select-none selection:bg-primary selection:text-primary-foreground data-[size=sm]:h-8 data-[size=sm]:rounded-[8px] data-[size=sm]:py-1",
          "focus-visible:skeu-well-focus",
          "aria-invalid:skeu-well-invalid aria-invalid:focus-visible:ring-2 aria-invalid:focus-visible:ring-destructive/25",
          "disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50",
          className
        )}
        {...props}
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-1.5 right-1.5 flex w-6 items-center justify-center border-l border-[var(--skeu-seam-dark)] pl-1 text-muted-foreground select-none"
      >
        <ChevronDownIcon className="size-3.5" data-slot="native-select-icon" />
      </span>
    </div>
  )
}

function NativeSelectOption({
  className,
  ...props
}: React.ComponentProps<"option">) {
  return (
    <option
      data-slot="native-select-option"
      className={cn("bg-[Canvas] text-[CanvasText]", className)}
      {...props}
    />
  )
}

function NativeSelectOptGroup({
  className,
  ...props
}: React.ComponentProps<"optgroup">) {
  return (
    <optgroup
      data-slot="native-select-optgroup"
      className={cn("bg-[Canvas] text-[CanvasText]", className)}
      {...props}
    />
  )
}

export { NativeSelect, NativeSelectOptGroup, NativeSelectOption }
