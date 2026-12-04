import * as React from "react"
import { cn } from "cn"

function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        "skeu-well flex field-sizing-content min-h-20 w-full rounded-[10px] px-3 py-2 text-[0.8125rem] font-normal text-foreground transition-[border-color,box-shadow,opacity] duration-150 outline-none selection:bg-primary selection:text-primary-foreground",
        "placeholder:text-muted-foreground",
        "focus-visible:skeu-well-focus",
        "aria-invalid:skeu-well-invalid aria-invalid:focus-visible:ring-2 aria-invalid:focus-visible:ring-destructive/25",
        "disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50",
        className
      )}
      {...props}
    />
  )
}

export { Textarea }
