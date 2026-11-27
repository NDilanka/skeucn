"use client"

import * as React from "react"
import { cn } from "cn"
import { Switch as SwitchPrimitive } from "radix-ui"

export interface SwitchProps
  extends React.ComponentProps<typeof SwitchPrimitive.Root> {
  size?: "sm" | "default"
  accent?: "graphite" | "orange" | "emerald"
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
        "peer group/switch relative inline-flex shrink-0 cursor-pointer items-center rounded-full border-0 outline-none select-none",
        "transition-[box-shadow,background-color] duration-[200ms] ease-[cubic-bezier(0.32,0.72,0,1)]",
        "focus-visible:ring-2 focus-visible:ring-foreground/25 focus-visible:ring-offset-2 focus-visible:ring-offset-background dark:focus-visible:ring-[#45C19F]/55",
        "disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-45 data-[disabled]:pointer-events-none data-[disabled]:opacity-45",

        // Exact borderless pixel geometry
        !isSculpturalOrange && size === "default" && "h-[24px] w-[44px] p-[2px]",
        !isSculpturalOrange && size === "sm" && "h-[20px] w-[36px] p-[2px]",
        // Video 1 sculptural stadium geometry (54x28 -> 48x22 inner -> 30px thumb + 18px travel)
        isSculpturalOrange && size === "default" && "h-[28px] w-[54px] p-[3px]",
        isSculpturalOrange && size === "sm" && "h-[22px] w-[44px] p-[2px]",

        // Standard OFF track — Image 1 cool alabaster recess (Light) & obsidian well (Dark)
        !isSculpturalOrange && [
          "bg-gradient-to-b from-[#CFD1D6] to-[#DCDEE2]",
          "shadow-[inset_0_1.5px_3px_rgba(17,20,28,0.14),inset_0_0_0_1px_rgba(17,20,28,0.05),0_1px_0_rgba(255,255,255,0.95)]",
          "dark:from-[#0C0E12] dark:to-[#13161B]",
          "dark:shadow-[inset_0_2px_4px_rgba(0,0,0,0.88),inset_0_0_0_1px_rgba(255,255,255,0.055),0_1px_0_rgba(255,255,255,0.05)]",
        ],

        // Standard ON track: Image 1 pure monochrome charcoal (ADV switch)
        accent === "graphite" && [
          "data-[state=checked]:from-[#26282C] data-[state=checked]:to-[#3A3C42]",
          "data-[state=checked]:shadow-[inset_0_1.5px_3.5px_rgba(0,0,0,0.52),inset_0_0_0_1px_rgba(0,0,0,0.22),0_1px_0_rgba(255,255,255,0.95)]",
          "dark:data-[state=checked]:from-[#262B32] dark:data-[state=checked]:to-[#353B44]",
          "dark:data-[state=checked]:shadow-[inset_0_2px_4px_rgba(0,0,0,0.68),inset_0_0_0_1px_rgba(255,255,255,0.09),0_1px_0_rgba(255,255,255,0.06)]",
        ],

        // Video 1 Sculptural Mechanical Switch:
        // Light OFF = seamless milled alabaster recess; Light ON = satin charcoal channel; Dark = obsidian groove
        isSculpturalOrange && [
          "bg-gradient-to-b from-[#CFD2DA] via-[#D8DBE2] to-[#E3E5EB]",
          "shadow-[inset_0_2px_4.5px_rgba(17,20,28,0.18),inset_0_1px_1.5px_rgba(17,20,28,0.10),inset_0_0_0_1px_rgba(17,20,28,0.065),0_1px_0_rgba(255,255,255,0.96)]",
          "data-[state=checked]:from-[#24272E] data-[state=checked]:via-[#2C3038] data-[state=checked]:to-[#353A43]",
          "data-[state=checked]:shadow-[inset_0_2px_5px_rgba(0,0,0,0.62),inset_0_-1px_1px_rgba(255,255,255,0.08),inset_0_0_0_1px_rgba(0,0,0,0.28),0_1px_0_rgba(255,255,255,0.96)]",
          "dark:from-[#08090C] dark:via-[#0C0E12] dark:to-[#121419]",
          "dark:shadow-[inset_0_2.5px_5.5px_rgba(0,0,0,0.95),inset_0_-1px_1px_rgba(255,255,255,0.05),inset_0_0_0_1px_rgba(255,255,255,0.075),0_1px_0_rgba(255,255,255,0.06)]",
          "dark:data-[state=checked]:from-[#08090C] dark:data-[state=checked]:via-[#0C0E12] dark:data-[state=checked]:to-[#121419]",
          "dark:data-[state=checked]:shadow-[inset_0_2.5px_5.5px_rgba(0,0,0,0.95),inset_0_-1px_1px_rgba(255,255,255,0.05),inset_0_0_0_1px_rgba(255,255,255,0.075),0_1px_0_rgba(255,255,255,0.06)]",
        ],

        // Restrained studio emerald track
        accent === "emerald" && [
          "data-[state=checked]:from-[#247B60] data-[state=checked]:to-[#2FA884]",
          "data-[state=checked]:shadow-[inset_0_1.5px_3px_rgba(0,30,20,0.35),inset_0_0_0_1px_rgba(18,86,65,0.25),0_1px_0_rgba(255,255,255,0.95)]",
          "dark:data-[state=checked]:from-[#1B3932] dark:data-[state=checked]:to-[#244D44]",
          "dark:data-[state=checked]:shadow-[inset_0_2px_4px_rgba(0,0,0,0.65),inset_0_0_0_1px_rgba(69,193,159,0.32),0_1px_0_rgba(255,255,255,0.06)]",
        ],
        className
      )}
      {...props}
    >
      {/* Video 1 physical curved vermilion-orange mechanical collar — crisp crescent peeking from under pill */}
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
              "absolute top-0 left-0 translate-x-0 rounded-full opacity-0",
              "bg-[linear-gradient(180deg,#FF9238_0%,#F2570A_42%,#CA3702_82%,#8C2200_100%)]",
              "shadow-[inset_1px_1px_1.5px_rgba(255,232,198,0.60),-2px_0_8px_rgba(242,87,10,0.52)]",
              "transition-[opacity,transform] duration-[200ms] ease-[cubic-bezier(0.32,0.72,0,1)]",
              "group-data-[state=checked]/switch:opacity-100",
              size === "default"
                ? "size-[22px] group-data-[state=checked]/switch:translate-x-[12px]"
                : "size-[18px] group-data-[state=checked]/switch:translate-x-[10px]"
            )}
          />
        </span>
      )}

      {/* Thumb: Image 1 pure satin ceramic cap OR Video 1 machined aluminum pill with concentric concave scoop */}
      <SwitchPrimitive.Thumb
        data-slot="switch-thumb"
        className={cn(
          "pointer-events-none relative z-[2] flex items-center rounded-full border-0",
          "transition-transform duration-[200ms] ease-[cubic-bezier(0.32,0.72,0,1)] will-change-transform",

          // Image 1 snug smooth ceramic cap (ZERO inner dot)
          !isSculpturalOrange && [
            "justify-center",
            "bg-gradient-to-b from-[#FFFFFF] via-[#F7F8FA] to-[#EBEDF1]",
            "shadow-[inset_0_1px_0_rgba(255,255,255,1),inset_0_-1px_0_rgba(17,20,28,0.06),0_1px_2.5px_rgba(0,0,0,0.22),0_3px_6px_-1px_rgba(0,0,0,0.12)]",
            "dark:from-[#F2F4F8] dark:via-[#E2E5EC] dark:to-[#C9CED8]",
            "dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.92),inset_0_-1px_0_rgba(0,0,0,0.18),0_1.5px_3.5px_rgba(0,0,0,0.72),0_3px_7px_-1px_rgba(0,0,0,0.48)]",
            size === "default" &&
              "size-[20px] translate-x-0 data-[state=checked]:translate-x-[20px]",
            size === "sm" &&
              "size-[16px] translate-x-0 data-[state=checked]:translate-x-[16px]",
          ],

          // Video 1 machined bead-blasted aluminum pill thumb
          isSculpturalOrange && [
            "justify-end",
            "bg-[linear-gradient(155deg,#FFFFFF_0%,#F3F5F8_48%,#DFE3EA_100%)]",
            "shadow-[inset_0_1px_0.5px_rgba(255,255,255,1),inset_0_-1px_1px_rgba(17,20,28,0.12),0_2px_4px_rgba(17,20,28,0.22),0_4px_9px_-1px_rgba(17,20,28,0.14)]",
            "dark:bg-[linear-gradient(155deg,#ECEFF4_0%,#B7BDC8_48%,#747A86_100%)]",
            "dark:shadow-[inset_0_1px_0.5px_rgba(255,255,255,0.88),inset_0_-1px_1.5px_rgba(0,0,0,0.42),0_2px_5px_rgba(0,0,0,0.82),-2px_3px_8px_rgba(0,0,0,0.55)]",
            size === "default" &&
              "h-[22px] w-[30px] translate-x-0 data-[state=checked]:translate-x-[18px]",
            size === "sm" &&
              "h-[18px] w-[25px] translate-x-0 data-[state=checked]:translate-x-[15px]",
          ]
        )}
      >
        {/* Video 1 mathematically concentric, silky brushed-metal concave finger dish */}
        {isSculpturalOrange && (
          <span
            aria-hidden="true"
            className={cn(
              "block rounded-full",
              "bg-[linear-gradient(140deg,rgba(17,20,28,0.12)_0%,rgba(17,20,28,0.03)_48%,rgba(255,255,255,0.82)_100%)]",
              "shadow-[inset_1px_1px_2.5px_rgba(17,20,28,0.10),inset_-1px_-1px_2px_rgba(255,255,255,0.65)]",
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
