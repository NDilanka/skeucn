"use client"

import * as React from "react"
import { cn } from "cn"
import { OTPInput, OTPInputContext } from "input-otp"
import { MinusIcon } from "lucide-react"

function InputOTP({
  className,
  containerClassName,
  ...props
}: React.ComponentProps<typeof OTPInput> & {
  containerClassName?: string
}) {
  return (
    <OTPInput
      data-slot="input-otp"
      containerClassName={cn(
        "flex items-center gap-2 has-disabled:opacity-50",
        containerClassName
      )}
      className={cn("disabled:cursor-not-allowed", className)}
      {...props}
    />
  )
}

function InputOTPGroup({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="input-otp-group"
      className={cn("flex items-center gap-1.5", className)}
      {...props}
    />
  )
}

function InputOTPSlot({
  index,
  className,
  ...props
}: React.ComponentProps<"div"> & {
  index: number
}) {
  const inputOTPContext = React.useContext(OTPInputContext)
  const { char, hasFakeCaret, isActive } = inputOTPContext?.slots[index] ?? {}

  return (
    <div
      data-slot="input-otp-slot"
      data-active={isActive}
      className={cn(
        "skeu-well relative flex size-10 items-center justify-center rounded-[9px] font-mono text-base font-semibold tabular-nums text-foreground transition-[border-color,box-shadow,transform] duration-150 outline-none",
        // Active slot optical reticle & illuminated cavity
        "data-[active=true]:z-10 data-[active=true]:skeu-well-focus",
        // Error state
        "aria-invalid:skeu-well-invalid data-[active=true]:aria-invalid:ring-2 data-[active=true]:aria-invalid:ring-destructive/30",
        className
      )}
      {...props}
    >
      {char}
      {hasFakeCaret && (
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <div className="skeu-caret-pulse h-4 w-[1.5px] rounded-full bg-[var(--skeu-accent)] shadow-[0_0_6px_rgba(226,70,8,0.45)] dark:bg-[var(--skeu-emerald)] dark:shadow-[0_0_8px_rgba(69,193,159,0.65)]" />
        </div>
      )}
    </div>
  )
}

function InputOTPSeparator({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="input-otp-separator"
      role="separator"
      className={cn("flex items-center text-muted-foreground/75", className)}
      {...props}
    >
      <MinusIcon className="size-3.5" />
    </div>
  )
}

export { InputOTP, InputOTPGroup, InputOTPSlot, InputOTPSeparator }
