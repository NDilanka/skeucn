import { cn } from "cn"

function Skeleton({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="skeleton"
      className={cn(
        "animate-pulse rounded-lg [animation-duration:2.2s]",
        "bg-gradient-to-b from-[#DFE1E6] to-[#E8EAEE]",
        "shadow-[inset_0_1px_2px_rgba(17,20,28,0.065),0_1px_0_rgba(255,255,255,0.8)]",
        "dark:from-[#101216] dark:to-[#171A20]",
        "dark:shadow-[inset_0_1.5px_3px_rgba(0,0,0,0.58),0_1px_0_rgba(255,255,255,0.04)]",
        className
      )}
      {...props}
    />
  )
}

export { Skeleton }
