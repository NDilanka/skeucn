"use client"

import * as React from "react"
import { Slider as SliderPrimitive } from "@base-ui/react/slider"
import { cn } from "cn"

function Slider({
  className,
  defaultValue,
  value,
  min = 0,
  max = 100,
  orientation = "horizontal",
  showTicks = false,
  tickCount = 9,
  ...props
}: SliderPrimitive.Root.Props & {
  showTicks?: boolean
  tickCount?: number
}) {
  const _values = React.useMemo(
    () =>
      Array.isArray(value)
        ? value
        : typeof value === "number"
          ? [value]
          : Array.isArray(defaultValue)
            ? defaultValue
            : typeof defaultValue === "number"
              ? [defaultValue]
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
      className={cn(
        "group/slider relative data-horizontal:w-full data-vertical:h-full",
        isVertical && "inline-flex flex-col items-center",
        !isVertical && "flex flex-col",
        className
      )}
      data-slot="slider"
      defaultValue={defaultValue}
      value={value}
      min={min}
      max={max}
      orientation={orientation}
      thumbAlignment="edge"
      {...props}
    >
      <div
        className={cn(
          "relative flex items-center justify-center",
          isVertical ? "h-full" : "w-full",
          showTicks && isVertical && "w-11",
          showTicks && !isVertical && "px-1"
        )}
      >
        {showTicks && isVertical ? (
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
        ) : null}

        <SliderPrimitive.Control className="cn-slider relative flex w-full touch-none items-center select-none data-disabled:opacity-50 data-vertical:h-full data-vertical:w-auto data-vertical:flex-col">
          <SliderPrimitive.Track
            data-slot="slider-track"
            className="cn-slider-track relative grow overflow-hidden select-none"
          >
            <SliderPrimitive.Indicator
              data-slot="slider-range"
              className="cn-slider-range select-none data-horizontal:h-full data-vertical:w-full"
            />
          </SliderPrimitive.Track>
          {Array.from({ length: _values.length }, (_, index) => (
            <SliderPrimitive.Thumb
              data-slot="slider-thumb"
              key={index}
              index={index}
              className="cn-slider-thumb flex shrink-0 items-center justify-center select-none disabled:pointer-events-none disabled:opacity-50"
            >
              <span
                aria-hidden="true"
                className={cn(
                  "pointer-events-none block rounded-full bg-[#232428] dark:bg-[#17191C]",
                  isVertical
                    ? "h-[1.5px] w-[12px] shadow-[0_1px_0_rgba(255,255,255,0.75)] dark:shadow-[0_1px_0_rgba(255,255,255,0.65)]"
                    : "h-[10px] w-[1.5px] shadow-[1px_0_0_rgba(255,255,255,0.75)] dark:shadow-[1px_0_0_rgba(255,255,255,0.65)]"
                )}
              />
            </SliderPrimitive.Thumb>
          ))}
        </SliderPrimitive.Control>
      </div>

      {showTicks && !isVertical ? (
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
                    ? "h-[6px] bg-foreground/[0.24] dark:bg-white/[0.24]"
                    : isEnd
                      ? "h-[5px] bg-foreground/[0.17] dark:bg-white/[0.17]"
                      : "h-[4px] bg-foreground/[0.11] dark:bg-white/[0.11]"
                )}
              />
            )
          })}
        </div>
      ) : null}
    </SliderPrimitive.Root>
  )
}

export { Slider }
