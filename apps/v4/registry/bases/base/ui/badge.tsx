import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"

export type BadgeLedState = "emerald" | "orange" | "off"

const badgeVariants = cva(
  "cn-badge group/badge inline-flex w-fit shrink-0 items-center justify-center whitespace-nowrap focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 [&>svg]:pointer-events-none",
  {
    variants: {
      variant: {
        default: "cn-badge-variant-default",
        secondary: "cn-badge-variant-secondary",
        accent:
          "cn-badge-variant-accent border-[#B53404] bg-[#E24608] text-white dark:border-[#9E2A02]",
        emerald:
          "cn-badge-variant-emerald border-[#45C19F]/30 bg-[#45C19F]/10 text-[#1F7A60] dark:border-[#45C19F]/40 dark:bg-[#1D2F31] dark:text-[#58C4A4]",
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
}: useRender.ComponentProps<"span"> &
  VariantProps<typeof badgeVariants> & {
    led?: BadgeLedState
  }) {
  return useRender({
    defaultTagName: "span",
    props: mergeProps<"span">(
      {
        className: cn(badgeVariants({ variant }), className),
        children: led ? (
          <>
            <span
              aria-hidden="true"
              data-slot="badge-led"
              data-led={led}
              className={cn("skeu-led size-[5px]", `skeu-led-${led}`)}
            />
            {children}
          </>
        ) : (
          children
        ),
      },
      props
    ),
    render,
    state: {
      slot: "badge",
      variant,
      led,
    },
  })
}

export { Badge, badgeVariants }
