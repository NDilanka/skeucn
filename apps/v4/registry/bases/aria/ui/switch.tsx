"use client"

import { cn } from "cn"
import {
  composeRenderProps,
  Switch as SwitchPrimitive,
  type SwitchProps as SwitchPrimitiveProps,
} from "react-aria-components"

export type SwitchAccent = "graphite" | "orange" | "emerald"

export interface SwitchProps extends SwitchPrimitiveProps {
  size?: "sm" | "default"
  accent?: SwitchAccent
}

function Switch({
  className,
  size = "default",
  accent = "graphite",
  children,
  ...props
}: SwitchProps) {
  const isSculpturalOrange = accent === "orange"

  return (
    <SwitchPrimitive
      data-slot="switch"
      data-size={size}
      data-accent={accent}
      className={cn(
        "cn-switch cn-switch-aria peer group/switch relative inline-flex shrink-0 items-center outline-none select-none after:absolute after:-inset-x-3 after:-inset-y-2 data-disabled:cursor-not-allowed data-disabled:opacity-50",
        accent === "emerald" && "cn-switch-accent-emerald",
        isSculpturalOrange && "cn-switch-accent-orange",
        className
      )}
      {...props}
    >
      {composeRenderProps(children, (children, { isSelected }) => (
        <>
          {isSculpturalOrange ? (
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
                  isSelected && "translate-x-0 opacity-100",
                  size === "default"
                    ? "w-[30px] -translate-x-[18px]"
                    : "w-[25px] -translate-x-[15px]"
                )}
              />
            </span>
          ) : null}
          <span
            data-slot="switch-thumb"
            data-selected={isSelected || undefined}
            className={cn(
              "cn-switch-thumb cn-switch-thumb-aria pointer-events-none relative z-[2] flex items-center ring-0 transition-transform will-change-transform",
              isSculpturalOrange
                ? "cn-switch-thumb-orange justify-end"
                : "justify-center"
            )}
          >
            {isSculpturalOrange ? (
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
            ) : (
              <span
                aria-hidden="true"
                className={cn(
                  "skeu-knurled-h block rounded-full opacity-55",
                  size === "default" ? "h-[8px] w-[6px]" : "h-[6px] w-[5px]"
                )}
              />
            )}
          </span>
          {children}
        </>
      ))}
    </SwitchPrimitive>
  )
}

export { Switch }
