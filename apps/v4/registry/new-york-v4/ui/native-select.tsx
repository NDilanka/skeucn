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
    >
      <select
        data-slot="native-select"
        data-size={size}
        className={cn(
          "h-9 w-full min-w-0 appearance-none rounded-[9px] border px-3 py-1.5 pr-9 text-[0.8125rem] font-normal text-foreground transition-[border-color,box-shadow] duration-150 outline-none selection:bg-primary selection:text-primary-foreground data-[size=sm]:h-8 data-[size=sm]:py-1",
          "border-black/[0.065] bg-gradient-to-b from-[#EAECEF] to-[#F3F4F6]",
          "shadow-[inset_0_1.5px_2.5px_rgba(17,20,28,0.08),inset_0_0.5px_1px_rgba(17,20,28,0.04),0_1px_0_rgba(255,255,255,0.98)]",
          "dark:border-white/[0.06] dark:from-[#08090B] dark:via-[#0D0F13] dark:to-[#13161A]",
          "dark:shadow-[inset_0_2px_4.5px_rgba(0,0,0,0.80),inset_0_1px_1.5px_rgba(0,0,0,0.62),0_1px_0_rgba(255,255,255,0.07)]",
          "focus-visible:border-black/[0.22] focus-visible:bg-[#F7F8FA] focus-visible:bg-none focus-visible:shadow-[inset_0_1px_2px_rgba(17,20,28,0.05),0_0_0_2px_rgba(17,20,28,0.06)]",
          "dark:focus-visible:border-[#45C19F]/60 dark:focus-visible:bg-gradient-to-b dark:focus-visible:from-[#08090B] dark:focus-visible:via-[#0D0F13] dark:focus-visible:to-[#13161A] dark:focus-visible:shadow-[inset_0_2px_4.5px_rgba(0,0,0,0.80),0_0_0_1.5px_rgba(69,193,159,0.20)]",
          "aria-invalid:border-[#C44545]/45 aria-invalid:bg-gradient-to-b aria-invalid:from-[#EFE7E8] aria-invalid:to-[#F5EFEF] aria-invalid:shadow-[inset_0_1.5px_3px_rgba(150,38,38,0.09),0_1px_0_rgba(255,255,255,0.94)]",
          "dark:aria-invalid:border-[#D45555]/45 dark:aria-invalid:from-[#150D0E] dark:aria-invalid:via-[#171011] dark:aria-invalid:to-[#1B1416] dark:aria-invalid:shadow-[inset_0_2px_4.5px_rgba(0,0,0,0.82),0_1px_0_rgba(255,255,255,0.05)]",
          "disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50",
          className
        )}
        {...props}
      />
      <ChevronDownIcon
        className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-muted-foreground opacity-70 select-none"
        aria-hidden="true"
        data-slot="native-select-icon"
      />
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
