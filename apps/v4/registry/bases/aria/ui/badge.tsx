import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"

export type BadgeLedState =
  | "emerald"
  | "orange"
  | "amber"
  | "red"
  | "warm"
  | "off"

const badgeVariants = cva(
  "cn-badge group/badge inline-flex w-fit shrink-0 items-center justify-center whitespace-nowrap outline-none select-none aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 [&>svg]:pointer-events-none",
  {
    variants: {
      variant: {
        default: "cn-badge-variant-default",
        secondary: "cn-badge-variant-secondary",
        accent: "cn-badge-variant-accent",
        emerald: "cn-badge-variant-emerald",
        destructive: "cn-badge-variant-destructive",
        outline: "cn-badge-variant-outline",
        ghost: "cn-badge-variant-ghost",
        link: "cn-badge-variant-link",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

function Badge({
  className,
  variant = "default",
  led,
  render,
  children,
  ...props
}: React.ComponentProps<"span"> &
  VariantProps<typeof badgeVariants> & {
    led?: BadgeLedState
    render?: (props: React.HTMLAttributes<HTMLElement>) => React.ReactNode
  }) {
  const resolvedChildren = led ? (
    <>
      <span
        aria-hidden="true"
        data-slot="badge-led"
        data-led={led}
        className="skeu-led"
      />
      {children}
    </>
  ) : (
    children
  )

  if (render) {
    const renderProps = {
      "data-slot": "badge",
      "data-variant": variant,
      "data-led": led,
      className: cn(badgeVariants({ variant }), className),
      children: resolvedChildren,
      ...props,
    }

    return render(renderProps)
  }

  return (
    <span
      data-slot="badge"
      data-variant={variant}
      data-led={led}
      className={cn(badgeVariants({ variant }), className)}
      {...props}
    >
      {resolvedChildren}
    </span>
  )
}

export { Badge, badgeVariants }
