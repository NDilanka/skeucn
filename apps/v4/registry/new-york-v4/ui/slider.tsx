"use client"

import * as React from "react"
import { cn } from "cn"
import { Slider as SliderPrimitive } from "radix-ui"

export interface SliderProps
  extends React.ComponentProps<typeof SliderPrimitive.Root> {
  showTicks?: boolean
  tickCount?: number
  accent?: "graphite" | "orange" | "emerald"
}

function Slider({
  className,
  defaultValue,
  value,
  min = 0,
  max = 100,
  orientation = "horizontal",
  showTicks = false,
  tickCount = 9,
  accent = "graphite",
  ...props
}: SliderProps) {
  const _values = React.useMemo(
    () =>
      Array.isArray(value)
        ? value
        : Array.isArray(defaultValue)
          ? defaultValue
          : [min, max],
    [value, defaultValue, min, max]
  )

  const isVertical = orientation === "vertical"
  const ticks = React.useMemo(
    () => Array.from({ length: Math.max(3, tickCount) }, (_, i) => i),
    [tickCount]
  )

  return (
    <SliderPrimitive.Root
      data-slot="slider"
      data-accent={accent}
      defaultValue={defaultValue}
      value={value}
      min={min}
      max={max}
      orientation={orientation}
      className={cn(
        "group/slider relative flex touch-none items-center justify-center select-none data-[disabled]:opacity-45",
        "data-[orientation=horizontal]:h-6 data-[orientation=horizontal]:w-full",
        "data-[orientation=vertical]:h-full data-[orientation=vertical]:min-h-44 data-[orientation=vertical]:w-7 data-[orientation=vertical]:flex-col",
        showTicks && (isVertical ? "mx-3" : "mb-3"),
        className
      )}
      {...props}
    >
      {/* Whisper-faint Boss EQ-200 vertical flanking calibration hairlines */}
      {showTicks && isVertical && (
        <>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 -left-2.5 flex flex-col items-end justify-between py-[1px]"
          >
            {ticks.map((t) => {
              const isCenter = t === Math.floor(ticks.length / 2)
              const isEnd = t === 0 || t === ticks.length - 1
              return (
                <span
                  key={`l-${t}`}
                  className={cn(
                    "block h-px rounded-full",
                    isCenter
                      ? "w-[6px] bg-foreground/[0.24] dark:bg-white/[0.24]"
                      : isEnd
                        ? "w-[5px] bg-foreground/[0.17] dark:bg-white/[0.17]"
                        : "w-[4px] bg-foreground/[0.11] dark:bg-white/[0.11]"
                  )}
                />
              )
            })}
          </div>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 -right-2.5 flex flex-col items-start justify-between py-[1px]"
          >
            {ticks.map((t) => {
              const isCenter = t === Math.floor(ticks.length / 2)
              const isEnd = t === 0 || t === ticks.length - 1
              return (
                <span
                  key={`r-${t}`}
                  className={cn(
                    "block h-px rounded-full",
                    isCenter
                      ? "w-[6px] bg-foreground/[0.24] dark:bg-white/[0.24]"
                      : isEnd
                        ? "w-[5px] bg-foreground/[0.17] dark:bg-white/[0.17]"
                        : "w-[4px] bg-foreground/[0.11] dark:bg-white/[0.11]"
                  )}
                />
              )
            })}
          </div>
        </>
      )}

      {/* Razor-Slender 4px Recessed CNC Track Slot */}
      <SliderPrimitive.Track
        data-slot="slider-track"
        className={cn(
          "relative grow overflow-hidden rounded-full select-none",
          "bg-[#CACBCE] shadow-[inset_0_1px_2px_rgba(0,0,0,0.18),0_0.5px_0_rgba(255,255,255,0.92)]",
          "dark:bg-[#0B0D11] dark:shadow-[inset_0_1.5px_2.5px_rgba(0,0,0,0.96),0_0.5px_0_rgba(255,255,255,0.065)]",
          "data-[orientation=horizontal]:h-[4px] data-[orientation=horizontal]:w-full",
          "data-[orientation=vertical]:h-full data-[orientation=vertical]:w-[4px]"
        )}
      >
        <SliderPrimitive.Range
          data-slot="slider-range"
          className={cn(
            "absolute rounded-full select-none",
            "data-[orientation=horizontal]:h-full data-[orientation=vertical]:w-full",
            accent === "graphite" && "bg-[#2E2F33] dark:bg-[#495059]",
            accent === "orange" && "bg-[#D63B04]",
            accent === "emerald" && "bg-[#2FA884] dark:bg-[#45C19F]"
          )}
        />
      </SliderPrimitive.Track>

      {/* Two-Facet Machined Satin Aluminum Fader Cap floating over CNC slot */}
      {Array.from({ length: _values.length }, (_, index) => (
        <SliderPrimitive.Thumb
          data-slot="slider-thumb"
          key={index}
          className={cn(
            "relative flex shrink-0 cursor-grab items-center justify-center rounded-[5.5px] border-0 outline-none select-none",
            "active:cursor-grabbing",
            "transition-[box-shadow,filter] duration-120 ease-out",
            isVertical ? "h-[14px] w-[26px]" : "h-[22px] w-[14px]",
            // Borderless two-facet satin crown + lower bevel + rich downward floating cast shadow
            "bg-[linear-gradient(180deg,#FFFFFF_0%,#F4F5F8_46%,#EAECEF_53%,#DDE0E6_100%)]",
            "shadow-[inset_0_1px_0_rgba(255,255,255,1),inset_0_-1px_0_rgba(0,0,0,0.11),inset_0_0_0_1px_rgba(17,20,28,0.075),0_3px_6px_rgba(0,0,0,0.18),0_8px_14px_-3px_rgba(0,0,0,0.14)]",
            "active:shadow-[inset_0_1px_0_rgba(255,255,255,1),inset_0_-1px_0_rgba(0,0,0,0.13),inset_0_0_0_1px_rgba(17,20,28,0.09),0_4px_8px_rgba(0,0,0,0.22),0_10px_18px_-3px_rgba(0,0,0,0.18)]",
            "dark:bg-[linear-gradient(180deg,#F2F5F9_0%,#DFE3EA_46%,#CED3DC_53%,#B8BEC9_100%)]",
            "dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.92),inset_0_-1px_0_rgba(0,0,0,0.24),inset_0_0_0_1px_rgba(255,255,255,0.16),0_3px_7px_rgba(0,0,0,0.82),0_8px_16px_-3px_rgba(0,0,0,0.56)]",
            "dark:active:shadow-[inset_0_1px_0_rgba(255,255,255,0.95),inset_0_-1px_0_rgba(0,0,0,0.28),inset_0_0_0_1px_rgba(255,255,255,0.20),0_4px_9px_rgba(0,0,0,0.90),0_10px_20px_-3px_rgba(0,0,0,0.65)]",
            "focus-visible:ring-2 focus-visible:ring-foreground/30 focus-visible:ring-offset-2 focus-visible:ring-offset-background dark:focus-visible:ring-[#45C19F]/60",
            "after:absolute after:-inset-2",
            "disabled:pointer-events-none disabled:opacity-50"
          )}
        >
          {/* Crisp 1.5px Machined Dark Center Score Line + 1px Bright Micro-Highlight */}
          <span
            aria-hidden="true"
            className={cn(
              "pointer-events-none block rounded-full bg-[#232428] dark:bg-[#17191C]",
              isVertical
                ? "h-[1.5px] w-[15px] shadow-[0_1px_0_rgba(255,255,255,0.75)] dark:shadow-[0_1px_0_rgba(255,255,255,0.65)]"
                : "h-[11px] w-[1.5px] shadow-[1px_0_0_rgba(255,255,255,0.75)] dark:shadow-[1px_0_0_rgba(255,255,255,0.65)]"
            )}
          />
        </SliderPrimitive.Thumb>
      ))}

      {/* Optional delicate horizontal calibration ticks */}
      {showTicks && !isVertical && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 -bottom-2.5 flex items-start justify-between px-1"
        >
          {ticks.map((t) => {
            const isCenter = t === Math.floor(ticks.length / 2)
            const isEnd = t === 0 || t === ticks.length - 1
            return (
              <span
                key={`h-${t}`}
                className={cn(
                  "block w-px rounded-full",
                  isCenter
                    ? "h-[6px] bg-foreground/[0.24] dark:bg-white/[0.24]"
                    : isEnd
                      ? "h-[5px] bg-foreground/[0.17] dark:bg-white/[0.17]"
                      : "h-[4px] bg-foreground/[0.11] dark:bg-white/[0.11]"
                )}
              />
            )
          })}
        </div>
      )}
    </SliderPrimitive.Root>
  )
}

export { Slider }
