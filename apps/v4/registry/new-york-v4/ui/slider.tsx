"use client"

import * as React from "react"
import { cn } from "cn"
import { Slider as SliderPrimitive } from "radix-ui"

export type SliderAccent = "graphite" | "orange" | "emerald"

export interface SliderProps
  extends React.ComponentProps<typeof SliderPrimitive.Root> {
  showTicks?: boolean
  tickCount?: number
  accent?: SliderAccent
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
      {/* Calibrated console flanking vertical measurement ticks */}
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
                      ? "w-[6px] bg-foreground/[0.28] dark:bg-white/[0.28]"
                      : isEnd
                        ? "w-[5px] bg-foreground/[0.20] dark:bg-white/[0.20]"
                        : "w-[4px] bg-foreground/[0.12] dark:bg-white/[0.12]"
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
                      ? "w-[6px] bg-foreground/[0.28] dark:bg-white/[0.28]"
                      : isEnd
                        ? "w-[5px] bg-foreground/[0.20] dark:bg-white/[0.20]"
                        : "w-[4px] bg-foreground/[0.12] dark:bg-white/[0.12]"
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
          "skeu-slot relative grow overflow-hidden rounded-full select-none",
          "dark:shadow-[inset_0_1.5px_2.5px_rgba(0,0,0,0.96),inset_0_0_0_0.5px_rgba(255,255,255,0.10),0_1px_0_rgba(255,255,255,0.08)]",
          "data-[orientation=horizontal]:h-[4px] data-[orientation=horizontal]:w-full",
          "data-[orientation=vertical]:h-full data-[orientation=vertical]:w-[4px]"
        )}
      >
        <SliderPrimitive.Range
          data-slot="slider-range"
          className={cn(
            "absolute rounded-full select-none",
            "data-[orientation=horizontal]:h-full data-[orientation=vertical]:w-full",
            accent === "graphite" &&
              "bg-gradient-to-b from-[#3A3E47] to-[#23262C] dark:from-[#5C6470] dark:to-[#454B55]",
            accent === "orange" &&
              "bg-gradient-to-b from-[#F0581A] to-[#C63303]",
            accent === "emerald" &&
              "bg-gradient-to-b from-[#2FB88E] to-[#1E7C5F] dark:from-[#58D4B2] dark:to-[#34A887]"
          )}
        />
      </SliderPrimitive.Track>

      {/* Two-Facet Brushed Machined Aluminum Fader Cap with micro-knurled flanks & center score line */}
      {Array.from({ length: _values.length }, (_, index) => (
        <SliderPrimitive.Thumb
          data-slot="slider-thumb"
          key={index}
          className={cn(
            "skeu-focus-halo relative flex shrink-0 cursor-grab items-center justify-center gap-[2px] rounded-[5px] border-0 outline-none select-none",
            "active:cursor-grabbing",
            "transition-[box-shadow,transform] duration-120 ease-out",
            isVertical ? "h-[14px] w-[26px] flex-col" : "h-[24px] w-[14px]",
            "bg-[linear-gradient(180deg,#FFFFFF_0%,#F3F5F8_46%,#E8EBF0_53%,#D9DDE4_100%)]",
            "shadow-[inset_0_1px_0_rgba(255,255,255,1),inset_0_-1.5px_0_rgba(17,22,32,0.13),inset_0_0_0_1px_rgba(17,22,32,0.09),0_3px_6px_rgba(17,22,32,0.18),0_8px_14px_-3px_rgba(17,22,32,0.14)]",
            "active:shadow-[inset_0_1px_0_rgba(255,255,255,1),inset_0_-1.5px_0_rgba(17,22,32,0.16),inset_0_0_0_1px_rgba(17,22,32,0.12),0_4px_9px_rgba(17,22,32,0.24),0_10px_20px_-3px_rgba(17,22,32,0.18)]",
            "dark:bg-[linear-gradient(180deg,#F2F5F9_0%,#DFE3EA_46%,#CCD2DC_53%,#B4BBC7_100%)]",
            "dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.95),inset_0_-1.5px_0_rgba(0,0,0,0.26),inset_0_0_0_1px_rgba(255,255,255,0.18),0_3px_7px_rgba(0,0,0,0.84),0_8px_16px_-3px_rgba(0,0,0,0.58)]",
            "dark:active:shadow-[inset_0_1px_0_rgba(255,255,255,0.98),inset_0_-1.5px_0_rgba(0,0,0,0.30),inset_0_0_0_1px_rgba(255,255,255,0.24),0_4px_10px_rgba(0,0,0,0.92),0_10px_22px_-3px_rgba(0,0,0,0.68)]",
            "after:absolute after:-inset-2",
            "disabled:pointer-events-none disabled:opacity-50"
          )}
        >
          <span
            aria-hidden="true"
            className={cn(
              "pointer-events-none block rounded-full bg-black/[0.15] dark:bg-black/30",
              isVertical ? "h-px w-[11px]" : "h-[7px] w-px"
            )}
          />
          <span
            aria-hidden="true"
            className={cn(
              "pointer-events-none block rounded-full bg-[#232428] dark:bg-[#17191C]",
              isVertical
                ? "h-[1.5px] w-[15px] shadow-[0_1px_0_rgba(255,255,255,0.78)] dark:shadow-[0_1px_0_rgba(255,255,255,0.68)]"
                : "h-[12px] w-[1.5px] shadow-[1px_0_0_rgba(255,255,255,0.78)] dark:shadow-[1px_0_0_rgba(255,255,255,0.68)]"
            )}
          />
          <span
            aria-hidden="true"
            className={cn(
              "pointer-events-none block rounded-full bg-black/[0.15] dark:bg-black/30",
              isVertical ? "h-px w-[11px]" : "h-[7px] w-px"
            )}
          />
        </SliderPrimitive.Thumb>
      ))}

      {/* Optional calibrated horizontal console ticks */}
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
                    ? "h-[6px] bg-foreground/[0.28] dark:bg-white/[0.28]"
                    : isEnd
                      ? "h-[5px] bg-foreground/[0.20] dark:bg-white/[0.20]"
                      : "h-[4px] bg-foreground/[0.12] dark:bg-white/[0.12]"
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
