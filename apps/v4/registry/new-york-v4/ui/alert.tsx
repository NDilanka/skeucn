import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"

const alertVariants = cva(
  "group/alert skeu-annunciator relative grid w-full grid-cols-[0_1fr] items-start gap-y-1 rounded-xl py-3.5 pr-4 pl-6 text-sm has-data-[slot=alert-action]:pr-18 has-[>svg]:grid-cols-[calc(var(--spacing)*4)_1fr] has-[>svg]:gap-x-3 [&>svg]:size-4 [&>svg]:translate-y-0.5 [&>svg]:text-current",
  {
    variants: {
      variant: {
        default:
          "skeu-chassis text-card-foreground [--skeu-annunciator-color:var(--skeu-emerald)] [--skeu-annunciator-glow:rgba(34,139,107,0.34)] dark:[--skeu-annunciator-glow:rgba(69,193,159,0.52)]",
        destructive: [
          "border border-[#C43030]/25 bg-gradient-to-b from-[#FCF6F6] via-[#F9F0F0] to-[#F3E7E7] text-[#A22222]",
          "shadow-[inset_0_1px_0_rgba(255,255,255,0.92),inset_0_-1px_0_rgba(162,34,34,0.06),0_1px_2px_rgba(17,22,32,0.055),0_6px_16px_-4px_rgba(168,40,40,0.10)]",
          "[--skeu-annunciator-color:var(--skeu-crimson)] [--skeu-annunciator-glow:rgba(196,48,48,0.45)]",
          "dark:border-[#E04F4F]/32 dark:from-[#261B1D] dark:via-[#211719] dark:to-[#1B1315] dark:text-[#F48A8A]",
          "dark:shadow-[inset_0_1px_0_rgba(255,220,220,0.09),inset_0_-1px_0_rgba(0,0,0,0.45),0_2px_8px_rgba(0,0,0,0.48)]",
          "dark:[--skeu-annunciator-glow:rgba(224,79,79,0.62)]",
          "*:data-[slot=alert-description]:text-[#8F2626]/90 dark:*:data-[slot=alert-description]:text-[#EEA0A0]/90 [&>svg]:text-current",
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
  variant = "default",
  ...props
}: React.ComponentProps<"div"> & VariantProps<typeof alertVariants>) {
  return (
    <div
      data-slot="alert"
      data-variant={variant}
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
        "col-start-2 line-clamp-1 min-h-4 text-[0.875rem] font-medium tracking-[-0.012em] [&_a]:underline [&_a]:underline-offset-3 [&_a]:hover:text-foreground",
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
        "col-start-2 grid justify-items-start gap-1 text-[0.8125rem] leading-relaxed text-muted-foreground [&_a]:underline [&_a]:underline-offset-3 [&_a]:hover:text-foreground [&_p]:leading-relaxed",
        className
      )}
      {...props}
    />
  )
}

function AlertAction({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="alert-action"
      className={cn("absolute top-2.5 right-2.5", className)}
      {...props}
    />
  )
}

export { Alert, AlertTitle, AlertDescription, AlertAction }
