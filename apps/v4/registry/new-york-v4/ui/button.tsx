import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"
import { Slot } from "radix-ui"

export type TactileLedState = "emerald" | "orange" | "off"

const buttonVariants = cva(
  "group/button skeu-press relative inline-flex shrink-0 cursor-pointer items-center justify-center rounded-[8px] text-[0.8125rem] font-medium tracking-[-0.01em] whitespace-nowrap outline-none select-none focus-visible:ring-2 focus-visible:ring-ring/45 focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--skeu-panel)] disabled:pointer-events-none disabled:opacity-45 aria-invalid:ring-2 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/30 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default: [
          "border-0 bg-gradient-to-b from-[#3B3E46] via-[#2C2F36] to-[#1F2127] text-[#F8F9FA]",
          "shadow-[inset_0_1px_0.5px_rgba(255,255,255,0.19),inset_0_-1.5px_1px_rgba(0,0,0,0.46),inset_0_0_0_1px_rgba(0,0,0,0.26),0_1px_2px_rgba(17,20,28,0.22),0_4px_10px_-2px_rgba(17,20,28,0.18)]",
          "hover:from-[#434750] hover:via-[#33373F] hover:to-[#24272D]",
          "active:shadow-[inset_0_2px_4px_rgba(0,0,0,0.50),inset_0_-1px_0_rgba(255,255,255,0.06),inset_0_0_0_1px_rgba(0,0,0,0.34),0_0.5px_1px_rgba(17,20,28,0.14)]",
          "dark:from-[#EFF2F6] dark:via-[#E3E7ED] dark:to-[#D5DAE2] dark:text-[#14161A]",
          "dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.95),inset_0_-1.5px_1px_rgba(0,0,0,0.14),inset_0_0_0_1px_rgba(255,255,255,0.22),0_1px_2.5px_rgba(0,0,0,0.48),0_5px_12px_-2px_rgba(0,0,0,0.44)]",
          "dark:hover:from-[#F6F8FB] dark:hover:via-[#EAEFF4] dark:hover:to-[#DCE1E9]",
          "dark:active:shadow-[inset_0_2px_3.5px_rgba(0,0,0,0.22),inset_0_-1px_0_rgba(255,255,255,0.45),0_0.5px_1.5px_rgba(0,0,0,0.38)]",
        ].join(" "),
        accent: [
          "border-0 bg-gradient-to-b from-[#F35D1C] via-[#E24609] to-[#CC3604] text-white",
          "shadow-[inset_0_1px_0.5px_rgba(255,226,204,0.46),inset_0_-1.5px_1px_rgba(110,22,0,0.34),inset_0_0_0_1px_rgba(130,28,0,0.18),0_1px_2px_rgba(18,16,14,0.20),0_4px_10px_-2px_rgba(18,16,14,0.18)]",
          "hover:from-[#F86726] hover:via-[#EB4E0E] hover:to-[#D53C06]",
          "active:shadow-[inset_0_2px_4px_rgba(88,16,0,0.44),inset_0_-1px_0_rgba(255,220,195,0.16),inset_0_0_0_1px_rgba(115,24,0,0.26),0_0.5px_1px_rgba(18,16,14,0.14)]",
          "dark:shadow-[inset_0_1px_0.5px_rgba(255,226,204,0.42),inset_0_-1.5px_1px_rgba(92,16,0,0.44),inset_0_0_0_1px_rgba(120,24,0,0.24),0_1px_2.5px_rgba(0,0,0,0.52),0_5px_12px_-2px_rgba(0,0,0,0.48)]",
          "dark:active:shadow-[inset_0_2px_4.5px_rgba(72,12,0,0.58),inset_0_0_0_1px_rgba(100,20,0,0.30),0_0.5px_1.5px_rgba(0,0,0,0.42)]",
        ].join(" "),
        secondary: [
          "border-0 bg-gradient-to-b from-[#FFFFFF] via-[#F9FAFC] to-[#EFF1F5] text-[#222428]",
          "shadow-[inset_0_1px_0_rgba(255,255,255,1),inset_0_-1px_0_rgba(17,20,28,0.065),inset_0_0_0_1px_rgba(17,20,28,0.08),0_1px_2px_rgba(17,20,28,0.065),0_3px_8px_-2px_rgba(17,20,28,0.055)]",
          "hover:from-[#FFFFFF] hover:via-[#FCFDFF] hover:to-[#F3F5F8]",
          "active:shadow-[inset_0_1.5px_3px_rgba(17,20,28,0.12),inset_0_0_0_1px_rgba(17,20,28,0.10),0_0.5px_1px_rgba(17,20,28,0.04)]",
          "dark:from-[#30353C] dark:via-[#282D33] dark:to-[#22262C] dark:text-[#EEF2F5]",
          "dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.13),inset_0_-1px_0_rgba(0,0,0,0.36),inset_0_0_0_1px_rgba(255,255,255,0.06),0_1.5px_3px_rgba(0,0,0,0.44),0_5px_12px_-3px_rgba(0,0,0,0.38)]",
          "dark:hover:from-[#373D45] dark:hover:via-[#2E343B] dark:hover:to-[#272C32]",
          "dark:active:shadow-[inset_0_2px_4px_rgba(0,0,0,0.56),inset_0_0_0_1px_rgba(255,255,255,0.04),0_0.5px_1.5px_rgba(0,0,0,0.36)]",
        ].join(" "),
        outline: [
          "border border-black/[0.10] bg-black/[0.015] text-foreground",
          "shadow-[inset_0_1px_2px_rgba(17,20,28,0.045),0_1px_0_rgba(255,255,255,0.90)]",
          "hover:border-black/[0.16] hover:bg-black/[0.03]",
          "active:bg-black/[0.05] active:shadow-[inset_0_1.5px_3px_rgba(17,20,28,0.09)]",
          "dark:border-white/[0.10] dark:bg-white/[0.02]",
          "dark:shadow-[inset_0_1px_2px_rgba(0,0,0,0.42),0_1px_0_rgba(255,255,255,0.045)]",
          "dark:hover:border-white/[0.17] dark:hover:bg-white/[0.045]",
          "dark:active:bg-black/25 dark:active:shadow-[inset_0_2px_4px_rgba(0,0,0,0.55)]",
        ].join(" "),
        ghost: [
          "border-0 bg-transparent text-foreground/80 shadow-none",
          "hover:bg-black/[0.04] hover:text-foreground",
          "active:bg-black/[0.06]",
          "dark:hover:bg-white/[0.05] dark:active:bg-white/[0.07]",
        ].join(" "),
        destructive: [
          "border-0 bg-gradient-to-b from-[#DF4848] via-[#CE3434] to-[#B82727] text-white",
          "shadow-[inset_0_1px_0.5px_rgba(255,224,224,0.38),inset_0_-1.5px_1px_rgba(70,10,10,0.34),inset_0_0_0_1px_rgba(110,18,18,0.22),0_1px_2px_rgba(17,20,28,0.20),0_4px_10px_-2px_rgba(17,20,28,0.18)]",
          "hover:from-[#E65252] hover:via-[#D73B3B] hover:to-[#C22C2C]",
          "active:shadow-[inset_0_2px_4px_rgba(60,10,10,0.44),inset_0_0_0_1px_rgba(100,16,16,0.28),0_0.5px_1px_rgba(17,20,28,0.14)]",
          "dark:shadow-[inset_0_1px_0.5px_rgba(255,220,220,0.30),inset_0_-1.5px_1px_rgba(60,10,10,0.44),inset_0_0_0_1px_rgba(100,16,16,0.26),0_1px_2.5px_rgba(0,0,0,0.50),0_5px_12px_-2px_rgba(0,0,0,0.46)]",
          "dark:active:shadow-[inset_0_2px_4.5px_rgba(50,8,8,0.58),inset_0_0_0_1px_rgba(90,14,14,0.30),0_0.5px_1.5px_rgba(0,0,0,0.40)]",
          "focus-visible:ring-destructive/50",
        ].join(" "),
        link: "border-0 bg-transparent text-foreground underline-offset-4 shadow-none hover:text-[#E24608] hover:underline active:translate-y-0",
      },
      size: {
        default:
          "h-9 gap-2 px-3.5 has-[>svg]:px-3 has-data-[icon=inline-end]:pr-3 has-data-[icon=inline-start]:pl-3",
        xs: "h-7 gap-1.5 rounded-[6px] px-2.5 text-xs has-[>svg]:px-2 has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2 [&_svg:not([class*='size-'])]:size-3",
        sm: "h-8 gap-1.5 rounded-[7px] px-3 text-[0.78rem] has-[>svg]:px-2.5 has-data-[icon=inline-end]:pr-2.5 has-data-[icon=inline-start]:pl-2.5 [&_svg:not([class*='size-'])]:size-3.5",
        lg: "h-10 gap-2 rounded-[10px] px-4.5 text-sm has-[>svg]:px-4 has-data-[icon=inline-end]:pr-4 has-data-[icon=inline-start]:pl-4",
        icon: "size-9 rounded-[8px]",
        "icon-xs":
          "size-7 rounded-[6px] [&_svg:not([class*='size-'])]:size-3.5",
        "icon-sm":
          "size-8 rounded-[7px] [&_svg:not([class*='size-'])]:size-3.5",
        "icon-lg": "size-10 rounded-[10px]",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

function Button({
  className,
  variant = "default",
  size = "default",
  asChild = false,
  led,
  children,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean
    led?: TactileLedState
  }) {
  const Comp = asChild ? Slot.Root : "button"

  return (
    <Comp
      data-slot="button"
      data-variant={variant}
      data-size={size}
      data-led={led}
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    >
      {!asChild && led ? (
        <>
          <span
            aria-hidden="true"
            data-slot="button-led"
            data-led={led}
            className={cn("skeu-led size-[5px]", `skeu-led-${led}`)}
          />
          {children}
        </>
      ) : (
        children
      )}
    </Comp>
  )
}

export { Button, buttonVariants }
