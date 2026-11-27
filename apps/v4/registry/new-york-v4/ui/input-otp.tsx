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
      className={cn("flex items-center", className)}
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
        "relative flex h-9 w-9 items-center justify-center border-y border-r font-mono text-[0.875rem] font-medium text-foreground transition-[border-color,box-shadow] duration-150 outline-none first:rounded-l-[9px] first:border-l last:rounded-r-[9px]",
        // Machined debossed well craft matching Input
        "border-black/[0.075] bg-gradient-to-b from-[#EAECEF] to-[#F3F4F6]",
        "shadow-[inset_0_1.5px_2.5px_rgba(17,20,28,0.08),inset_0_0.5px_1px_rgba(17,20,28,0.04),0_1px_0_rgba(255,255,255,0.98)]",
        "dark:border-white/[0.07] dark:from-[#08090B] dark:via-[#0D0F13] dark:to-[#13161A]",
        "dark:shadow-[inset_0_2px_4.5px_rgba(0,0,0,0.80),inset_0_1px_1.5px_rgba(0,0,0,0.62),0_1px_0_rgba(255,255,255,0.07)]",
        // Active slot highlight
        "data-[active=true]:z-10 data-[active=true]:border-black/[0.24] data-[active=true]:bg-[#F7F8FA] data-[active=true]:bg-none data-[active=true]:shadow-[inset_0_1px_2px_rgba(17,20,28,0.05),0_0_0_2px_rgba(17,20,28,0.08)]",
        "dark:data-[active=true]:border-[#45C19F]/65 dark:data-[active=true]:bg-gradient-to-b dark:data-[active=true]:from-[#08090B] dark:data-[active=true]:via-[#0D0F13] dark:data-[active=true]:to-[#13161A] dark:data-[active=true]:shadow-[inset_0_2px_4.5px_rgba(0,0,0,0.80),0_0_0_1.5px_rgba(69,193,159,0.22)]",
        // Error state
        "aria-invalid:border-[#C44545]/50 data-[active=true]:aria-invalid:border-[#C44545]/60 data-[active=true]:aria-invalid:shadow-[inset_0_1.5px_3px_rgba(150,38,38,0.09),0_0_0_2px_rgba(196,69,69,0.16)]",
        "dark:aria-invalid:border-[#D45555]/50 dark:data-[active=true]:aria-invalid:border-[#D45555]/65",
        className
      )}
      {...props}
    >
      {char}
      {hasFakeCaret && (
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <div className="h-4 w-px animate-caret-blink bg-foreground duration-1000 dark:bg-[#45C19F]" />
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
      className={cn("text-muted-foreground/60", className)}
      {...props}
    >
      <MinusIcon className="size-3.5" />
    </div>
  )
}

export { InputOTP, InputOTPGroup, InputOTPSlot, InputOTPSeparator }
