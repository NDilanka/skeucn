"use client"

import type * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"
import {
  Button as ButtonPrimitive,
  Link as LinkPrimitive,
  type ButtonProps as ButtonPrimitiveProps,
  type LinkProps as LinkPrimitiveProps,
} from "react-aria-components"

export type ButtonLedState =
  | "emerald"
  | "orange"
  | "amber"
  | "red"
  | "warm"
  | "off"

export type TactileLedState = ButtonLedState

const buttonVariants = cva(
  "cn-button group/button inline-flex shrink-0 items-center justify-center whitespace-nowrap outline-none select-none disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "cn-button-variant-default",
        accent: "cn-button-variant-accent",
        outline: "cn-button-variant-outline",
        secondary: "cn-button-variant-secondary",
        ghost: "cn-button-variant-ghost",
        destructive: "cn-button-variant-destructive",
        link: "cn-button-variant-link",
      },
      size: {
        default: "cn-button-size-default",
        xs: "cn-button-size-xs",
        sm: "cn-button-size-sm",
        lg: "cn-button-size-lg",
        icon: "cn-button-size-icon",
        "icon-xs": "cn-button-size-icon-xs",
        "icon-sm": "cn-button-size-icon-sm",
        "icon-lg": "cn-button-size-icon-lg",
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
  led,
  children,
  ...props
}: Omit<ButtonPrimitiveProps, "className"> &
  React.RefAttributes<HTMLButtonElement> &
  VariantProps<typeof buttonVariants> & {
    className?: string
    led?: ButtonLedState
  }) {
  const ledIndicator = led ? (
    <span
      aria-hidden="true"
      data-slot="button-led"
      data-led={led}
      className="skeu-led"
    />
  ) : null

  return (
    <ButtonPrimitive
      data-slot="button"
      data-variant={variant}
      data-size={size}
      data-led={led}
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    >
      {typeof children === "function"
        ? (renderProps) => (
            <>
              {ledIndicator}
              {children(renderProps)}
            </>
          )
        : led
          ? (
              <>
                {ledIndicator}
                {children}
              </>
            )
          : children}
    </ButtonPrimitive>
  )
}

function LinkButton({
  className,
  variant = "default",
  size = "default",
  led,
  children,
  ...props
}: Omit<LinkPrimitiveProps, "className"> &
  VariantProps<typeof buttonVariants> & {
    className?: string
    led?: ButtonLedState
  }) {
  const ledIndicator = led ? (
    <span
      aria-hidden="true"
      data-slot="button-led"
      data-led={led}
      className="skeu-led"
    />
  ) : null

  return (
    <LinkPrimitive
      data-slot="button"
      data-variant={variant}
      data-size={size}
      data-led={led}
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    >
      {typeof children === "function"
        ? (renderProps) => (
            <>
              {ledIndicator}
              {children(renderProps)}
            </>
          )
        : led
          ? (
              <>
                {ledIndicator}
                {children}
              </>
            )
          : children}
    </LinkPrimitive>
  )
}

export { Button, LinkButton, buttonVariants }
