"use client"

import * as React from "react"
import { cn } from "cn"
import { Switch as SwitchPrimitive } from "radix-ui"

export type SwitchAccent = "graphite" | "orange" | "emerald"

export interface SwitchProps
  extends React.ComponentProps<typeof SwitchPrimitive.Root> {
  size?: "sm" | "default"
  accent?: SwitchAccent
}

function Switch({
  className,
  size = "default",
  accent = "graphite",
  ...props
}: SwitchProps) {
  const isSculpturalOrange = accent === "orange"

  return (
    <SwitchPrimitive.Root
      data-slot="switch"
      data-size={size}
      data-accent={accent}
      className={cn(
        "peer group/switch skeu-focus-halo relative inline-flex shrink-0 cursor-pointer items-center rounded-full border-0 outline-none select-none",
        "transition-[box-shadow,background-color] duration-[200ms] ease-[var(--skeu-ease-detent)]",
        "aria-invalid:ring-2 aria-invalid:ring-destructive/35 dark:aria-invalid:ring-destructive/45",
        "disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-45 data-[disabled]:pointer-events-none data-[disabled]:opacity-45",

        // Geometry
        !isSculpturalOrange && size === "default" && "h-[24px] w-[44px] p-[2px]",
        !isSculpturalOrange && size === "sm" && "h-[20px] w-[36px] p-[2px]",
        isSculpturalOrange && size === "default" && "h-[28px] w-[54px] p-[3px]",
        isSculpturalOrange && size === "sm" && "h-[22px] w-[44px] p-[2px]",

        // Standard OFF track — high-contrast CNC-milled slot in both Light & Dark
        !isSculpturalOrange && [
          "skeu-slot",
          "shadow-[inset_0_1.5px_3px_rgba(17,22,32,0.20),inset_0_0_0_1px_rgba(17,22,32,0.08),0_1px_0_rgba(255,255,255,0.96)]",
          "dark:shadow-[inset_0_2px_4px_rgba(0,0,0,0.94),inset_0_0_0_1px_rgba(255,255,255,0.13),0_1px_0_rgba(255,255,255,0.09)]",
        ],

        // Graphite ON track
        accent === "graphite" && [
          "data-[state=checked]:bg-gradient-to-b data-[state=checked]:from-[#25282E] data-[state=checked]:to-[#383C44]",
          "data-[state=checked]:shadow-[inset_0_1.5px_3.5px_rgba(0,0,0,0.55),inset_0_0_0_1px_rgba(0,0,0,0.24),0_1px_0_rgba(255,255,255,0.95)]",
          "dark:data-[state=checked]:from-[#1D4037] dark:data-[state=checked]:to-[#295B4E]",
          "dark:data-[state=checked]:shadow-[inset_0_2px_4px_rgba(0,0,0,0.68),inset_0_0_0_1px_rgba(69,193,159,0.40),0_1px_0_rgba(255,255,255,0.08)]",
        ],

        // Emerald ON track
        accent === "emerald" && [
          "data-[state=checked]:bg-gradient-to-b data-[state=checked]:from-[#1F755A] data-[state=checked]:to-[#2DA37F]",
          "data-[state=checked]:shadow-[inset_0_1.5px_3px_rgba(0,30,20,0.36),inset_0_0_0_1px_rgba(18,86,65,0.28),0_1px_0_rgba(255,255,255,0.95)]",
          "dark:data-[state=checked]:from-[#1B3F36] dark:data-[state=checked]:to-[#25594C]",
          "dark:data-[state=checked]:shadow-[inset_0_2px_4px_rgba(0,0,0,0.68),inset_0_0_0_1px_rgba(69,193,159,0.42),0_1px_0_rgba(255,255,255,0.08)]",
        ],

        // Sculptural Braun Vermilion light-pipe actuator track
        isSculpturalOrange && [
          "bg-gradient-to-b from-[#C7CAD3] via-[#D4D7DF] to-[#DFE2E8]",
          "shadow-[inset_0_2px_4.5px_rgba(17,22,32,0.20),inset_0_1px_1.5px_rgba(17,22,32,0.12),inset_0_0_0_1px_rgba(17,22,32,0.08),0_1px_0_rgba(255,255,255,0.96)]",
          "data-[state=checked]:from-[#24272E] data-[state=checked]:via-[#2C3038] data-[state=checked]:to-[#353A43]",
          "data-[state=checked]:shadow-[inset_0_2px_5px_rgba(0,0,0,0.64),inset_0_-1px_1px_rgba(255,255,255,0.08),inset_0_0_0_1px_rgba(0,0,0,0.28),0_1px_0_rgba(255,255,255,0.96)]",
          "dark:from-[#07080B] dark:via-[#0B0D11] dark:to-[#111419]",
          "dark:shadow-[inset_0_2.5px_5.5px_rgba(0,0,0,0.96),inset_0_0_0_1px_rgba(255,255,255,0.13),0_1px_0_rgba(255,255,255,0.08)]",
          "dark:data-[state=checked]:from-[#07080B] dark:data-[state=checked]:via-[#0B0D11] dark:data-[state=checked]:to-[#111419]",
          "dark:data-[state=checked]:shadow-[inset_0_2.5px_5.5px_rgba(0,0,0,0.96),inset_0_0_0_1px_rgba(234,81,20,0.32),0_1px_0_rgba(255,255,255,0.08)]",
        ],
        className
      )}
      {...props}
    >
      {/* Glowing curved vermilion light-pipe collar flush from left edge under pill (zero left gap) */}
      {isSculpturalOrange && (
        <span
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute overflow-hidden rounded-full",
            size === "default" ? "inset-[3px]" : "inset-[2px]"
          )}
        >
          <span
            className={cn(
              "absolute inset-y-0 left-0 rounded-full opacity-0",
              "bg-[linear-gradient(180deg,#FF8E34_0%,#EA4E0A_48%,#C03102_86%,#8A2000_100%)]",
              "shadow-[inset_1px_1px_1.5px_rgba(255,232,198,0.58),0_0_10px_rgba(242,87,10,0.55)]",
              "transition-[opacity,transform] duration-[200ms] ease-[var(--skeu-ease-detent)]",
              "group-data-[state=checked]/switch:translate-x-0 group-data-[state=checked]/switch:opacity-100",
              size === "default"
                ? "w-[30px] -translate-x-[18px]"
                : "w-[25px] -translate-x-[15px]"
            )}
          />
        </span>
      )}

      <SwitchPrimitive.Thumb
        data-slot="switch-thumb"
        className={cn(
          "pointer-events-none relative z-[2] flex items-center rounded-full border-0",
          "transition-transform duration-[200ms] ease-[var(--skeu-ease-detent)] will-change-transform",

          // Standard machined ceramic/aluminum thumb with subtle twin knurled grip
          !isSculpturalOrange && [
            "justify-center",
            "bg-gradient-to-b from-[#FFFFFF] via-[#F7F8FA] to-[#E6E9EF]",
            "shadow-[inset_0_1px_0_rgba(255,255,255,1),inset_0_-1px_0_rgba(17,22,32,0.08),0_1px_2.5px_rgba(0,0,0,0.24),0_3px_6px_-1px_rgba(0,0,0,0.14)]",
            "dark:from-[#F2F4F8] dark:via-[#E0E4EC] dark:to-[#C5CBD6]",
            "dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.95),inset_0_-1px_0_rgba(0,0,0,0.22),0_1.5px_3.5px_rgba(0,0,0,0.78),0_3px_7px_-1px_rgba(0,0,0,0.52)]",
            size === "default" &&
              "size-[20px] translate-x-0 data-[state=checked]:translate-x-[20px]",
            size === "sm" &&
              "size-[16px] translate-x-0 data-[state=checked]:translate-x-[16px]",
          ],

          // Sculptural machined aluminum pill thumb with concentric finger scoop
          isSculpturalOrange && [
            "justify-end",
            "bg-[linear-gradient(155deg,#FFFFFF_0%,#F3F5F8_48%,#DCE1E9_100%)]",
            "shadow-[inset_0_1px_0.5px_rgba(255,255,255,1),inset_0_-1px_1px_rgba(17,22,32,0.14),0_2px_4px_rgba(17,22,32,0.24),0_4px_9px_-1px_rgba(17,22,32,0.16)]",
            "dark:bg-[linear-gradient(155deg,#ECEFF4_0%,#B7BDC8_48%,#747A86_100%)]",
            "dark:shadow-[inset_0_1px_0.5px_rgba(255,255,255,0.88),inset_0_-1px_1.5px_rgba(0,0,0,0.44),0_2px_5px_rgba(0,0,0,0.84),-2px_3px_8px_rgba(0,0,0,0.56)]",
            size === "default" &&
              "h-[22px] w-[30px] translate-x-0 data-[state=checked]:translate-x-[18px]",
            size === "sm" &&
              "h-[18px] w-[25px] translate-x-0 data-[state=checked]:translate-x-[15px]",
          ]
        )}
      >
        {!isSculpturalOrange ? (
          <span
            aria-hidden="true"
            className={cn(
              "skeu-knurled-h block rounded-full opacity-55",
              size === "default" ? "h-[8px] w-[6px]" : "h-[6px] w-[5px]"
            )}
          />
        ) : (
          <span
            aria-hidden="true"
            className={cn(
              "block rounded-full",
              "bg-[linear-gradient(140deg,rgba(17,22,32,0.12)_0%,rgba(17,22,32,0.03)_48%,rgba(255,255,255,0.82)_100%)]",
              "shadow-[inset_1px_1px_2.5px_rgba(17,22,32,0.10),inset_-1px_-1px_2px_rgba(255,255,255,0.65)]",
              "dark:bg-[linear-gradient(140deg,rgba(0,0,0,0.26)_0%,rgba(0,0,0,0.06)_50%,rgba(255,255,255,0.34)_100%)]",
              "dark:shadow-[inset_1px_1px_2.5px_rgba(0,0,0,0.26),inset_-1px_-1px_2px_rgba(255,255,255,0.28)]",
              size === "default"
                ? "mr-[4px] size-[14px]"
                : "mr-[3px] size-[12px]"
            )}
          />
        )}
      </SwitchPrimitive.Thumb>
    </SwitchPrimitive.Root>
  )
}

export { Switch }
