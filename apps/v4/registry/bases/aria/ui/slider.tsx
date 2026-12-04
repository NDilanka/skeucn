"use client"

import * as React from "react"
import { cn } from "cn"
import {
  SliderFill,
  Slider as SliderPrimitive,
  SliderThumb,
  SliderTrack,
  type SliderProps as SliderPrimitiveProps,
} from "react-aria-components"

export type SliderAccent = "graphite" | "orange" | "emerald"

type SliderValue = number | number[]
export type SliderProps<T extends SliderValue = SliderValue> = Omit<
  SliderPrimitiveProps<T>,
  "className"
> & {
  className?: string
  showTicks?: boolean
  tickCount?: number
  accent?: SliderAccent
}

function Slider<T extends SliderValue = SliderValue>({
  className,
  orientation = "horizontal",
  showTicks = false,
  tickCount = 9,
  accent = "graphite",
  ...props
}: SliderProps<T>) {
  const isVertical = orientation === "vertical"
  const ticks = React.useMemo(
    () => Array.from({ length: Math.max(3, tickCount) }, (_, i) => i),
    [tickCount]
  )

  const sliderElement = (
    <SliderPrimitive
      className={cn(
        "cn-slider group group/slider relative flex w-full touch-none items-center select-none data-disabled:opacity-50 data-vertical:h-full data-vertical:w-auto data-vertical:flex-col",
        !showTicks && className
      )}
      data-slot="slider"
      data-accent={accent}
      orientation={orientation}
      {...props}
    >
      {({ state }) => {
        return (
          <>
            <SliderTrack
              data-slot="slider-track"
              className="cn-slider-track relative grow overflow-hidden select-none"
            >
              <SliderFill
                data-slot="slider-range"
                data-accent={accent}
                className="cn-slider-range absolute select-none data-horizontal:h-full data-vertical:w-full"
              />
            </SliderTrack>
            {state.values.map((_, index) => (
              <SliderThumb
                data-slot="slider-thumb"
                key={index}
                index={index}
                className={cn(
                  "cn-slider-thumb flex shrink-0 items-center justify-center gap-[2px] select-none group-data-horizontal:top-[50%] group-data-vertical:left-[50%] disabled:pointer-events-none disabled:opacity-50",
                  isVertical && "flex-col"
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
                      ? "h-[1.5px] w-[14px] shadow-[0_1px_0_rgba(255,255,255,0.78)] dark:shadow-[0_1px_0_rgba(255,255,255,0.68)]"
                      : "h-[11px] w-[1.5px] shadow-[1px_0_0_rgba(255,255,255,0.78)] dark:shadow-[1px_0_0_rgba(255,255,255,0.68)]"
                  )}
                />
                <span
                  aria-hidden="true"
                  className={cn(
                    "pointer-events-none block rounded-full bg-black/[0.15] dark:bg-black/30",
                    isVertical ? "h-px w-[11px]" : "h-[7px] w-px"
                  )}
                />
              </SliderThumb>
            ))}
          </>
        )
      }}
    </SliderPrimitive>
  )

  if (!showTicks) {
    return sliderElement
  }

  return (
    <div
      className={cn(
        "relative select-none",
        isVertical
          ? "inline-flex h-full w-11 flex-col items-center justify-center"
          : "flex w-full flex-col",
        className
      )}
    >
      {isVertical ? (
        <>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-1.5 left-[4px] flex flex-col items-end justify-between"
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
            className="pointer-events-none absolute inset-y-1.5 right-[4px] flex flex-col items-start justify-between"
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
          {sliderElement}
        </>
      ) : (
        <>
          {sliderElement}
          <div
            aria-hidden="true"
            className="pointer-events-none mt-1 flex w-full items-start justify-between px-1.5"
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
        </>
      )}
    </div>
  )
}

export { Slider }
