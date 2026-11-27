import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"

const alertVariants = cva(
  "relative grid w-full grid-cols-[0_1fr] items-start gap-y-1 rounded-xl px-4 py-3.5 text-sm has-[>svg]:grid-cols-[calc(var(--spacing)*4)_1fr] has-[>svg]:gap-x-3 [&>svg]:size-4 [&>svg]:translate-y-0.5 [&>svg]:text-current",
  {
    variants: {
      variant: {
        default: "skeu-chassis text-card-foreground",
        destructive: [
          "border border-[#C93535]/20 bg-gradient-to-b from-[#FBF6F6] to-[#F5ECEC] text-[#A82828]",
          "shadow-[inset_0_1px_0_rgba(255,255,255,0.92),0_1px_2px_rgba(17,20,28,0.04),0_6px_14px_-6px_rgba(168,40,40,0.08)]",
          "dark:border-[#D44040]/28 dark:from-[#261D1F] dark:to-[#1F1719] dark:text-[#EE7878]",
          "dark:shadow-[inset_0_1px_0_rgba(255,220,220,0.08),0_2px_6px_rgba(0,0,0,0.42)]",
          "*:data-[slot=alert-description]:text-[#9A2E2E]/85 dark:*:data-[slot=alert-description]:text-[#E89898]/85 [&>svg]:text-current",
        ].join(" "),
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

function Alert({
  className,
  variant,
  ...props
}: React.ComponentProps<"div"> & VariantProps<typeof alertVariants>) {
  return (
    <div
      data-slot="alert"
      role="alert"
      className={cn(alertVariants({ variant }), className)}
      {...props}
    />
  )
}

function AlertTitle({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="alert-title"
      className={cn(
        "col-start-2 line-clamp-1 min-h-4 text-[0.875rem] font-medium tracking-[-0.01em]",
        className
      )}
      {...props}
    />
  )
}

function AlertDescription({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="alert-description"
      className={cn(
        "col-start-2 grid justify-items-start gap-1 text-[0.8125rem] leading-relaxed text-muted-foreground [&_p]:leading-relaxed",
        className
      )}
      {...props}
    />
  )
}

export { Alert, AlertTitle, AlertDescription }
