import { cn } from "cn"

function Skeleton({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="skeleton"
      className={cn("skeu-skeleton-well rounded-[8px]", className)}
      {...props}
    />
  )
}

export { Skeleton }
