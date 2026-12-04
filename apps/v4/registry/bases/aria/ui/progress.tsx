"use client"

import * as React from "react"
import { cn } from "cn"
import {
  Label as LabelPrimitive,
  ProgressBar as ProgressPrimitive,
  type LabelProps,
  type ProgressBarProps as ProgressPrimitiveProps,
} from "react-aria-components"

export type ProgressAccent = "graphite" | "emerald" | "orange"

type ProgressContextValue = {
  percentage?: number
  isIndeterminate: boolean
  valueText?: string
  accent?: ProgressAccent
}

const ProgressContext = React.createContext<ProgressContextValue | null>(null)

function useProgress() {
  const context = React.useContext(ProgressContext)
  if (!context) {
    throw new Error("useProgress must be used within a Progress.")
  }

  return context
}

function ProgressContent({
  children,
  percentage,
  isIndeterminate,
  valueText,
  accent,
}: ProgressContextValue & {
  children?: React.ReactNode
}) {
  const context = React.useMemo(
    () => ({ percentage, isIndeterminate, valueText, accent }),
    [percentage, isIndeterminate, valueText, accent]
  )

  return (
    <ProgressContext value={context}>
      {children}
      <ProgressTrack>
        <ProgressIndicator />
      </ProgressTrack>
    </ProgressContext>
  )
}

export interface ProgressProps
  extends Omit<ProgressPrimitiveProps, "children" | "className"> {
  children?: React.ReactNode
  className?: string
  accent?: ProgressAccent
}

function Progress({
  className,
  children,
  accent = "graphite",
  ...props
}: ProgressProps) {
  return (
    <ProgressPrimitive
      data-slot="progress"
      data-accent={accent}
      className={cn("cn-progress-root flex flex-wrap gap-3", className)}
      {...props}
    >
      {({ percentage, valueText, isIndeterminate }) => (
        <ProgressContent
          percentage={percentage}
          valueText={valueText}
          isIndeterminate={isIndeterminate}
          accent={accent}
        >
          {children}
        </ProgressContent>
      )}
    </ProgressPrimitive>
  )
}

function ProgressTrack({
  className,
  children,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span
      className={cn(
        "cn-progress-track relative flex w-full items-center overflow-x-hidden",
        className
      )}
      data-slot="progress-track"
      {...props}
    >
      {children}
      <span
        aria-hidden="true"
        data-slot="progress-ticks"
        className="cn-progress-ticks pointer-events-none absolute inset-0 rounded-full"
      />
    </span>
  )
}

function ProgressIndicator({
  className,
  style,
  ...props
}: React.ComponentProps<"span">) {
  const { percentage, isIndeterminate, accent } = useProgress()

  return (
    <span
      data-slot="progress-indicator"
      data-accent={accent}
      className={cn(
        "cn-progress-indicator h-full transition-[width,transform] duration-300 ease-[var(--skeu-ease-detent)]",
        className
      )}
      style={{
        ...style,
        width: `${isIndeterminate ? 100 : (percentage ?? 0)}%`,
      }}
      {...props}
    />
  )
}

function ProgressLabel({ className, ...props }: LabelProps) {
  return (
    <LabelPrimitive
      className={cn("cn-progress-label", className)}
      data-slot="progress-label"
      {...props}
    />
  )
}

function ProgressValue({
  className,
  children,
  ...props
}: Omit<React.ComponentProps<"span">, "children"> & {
  children?: (value: string) => React.ReactNode
}) {
  const { valueText } = useProgress()
  return (
    <span
      className={cn("cn-progress-value", className)}
      data-slot="progress-value"
      {...props}
    >
      {children && valueText != null ? children(valueText) : valueText}
    </span>
  )
}

export {
  Progress,
  ProgressTrack,
  ProgressIndicator,
  ProgressLabel,
  ProgressValue,
}
