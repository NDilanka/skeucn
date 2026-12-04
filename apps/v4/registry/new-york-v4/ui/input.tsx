import * as React from "react"
import { cn } from "cn"

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        "skeu-well h-9 w-full min-w-0 rounded-[9px] px-3 py-1.5 text-[0.8125rem] font-normal text-foreground transition-[border-color,box-shadow,opacity] duration-150 outline-none selection:bg-primary selection:text-primary-foreground",
        "placeholder:text-muted-foreground",
        "file:skeu-surface file:mr-2.5 file:inline-flex file:h-6 file:cursor-pointer file:items-center file:rounded-[6px] file:px-2 file:text-xs file:font-medium file:text-foreground",
        "focus-visible:skeu-well-focus",
        "aria-invalid:skeu-well-invalid aria-invalid:focus-visible:ring-2 aria-invalid:focus-visible:ring-destructive/25",
        "disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50",
        className
      )}
      {...props}
    />
  )
}

export { Input }
