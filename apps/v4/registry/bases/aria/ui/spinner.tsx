import * as React from "react"
import { cn } from "cn"

function Spinner({ className, ...props }: React.ComponentProps<"svg">) {
  return (
    <svg
      data-slot="spinner"
      role="status"
      aria-label="Loading"
      viewBox="0 0 24 24"
      fill="none"
      className={cn("cn-spinner", className)}
      {...props}
    >
      <circle
        cx="12"
        cy="12"
        r="7.5"
        stroke="currentColor"
        strokeOpacity="0.22"
        strokeWidth="1.25"
        strokeDasharray="1 2.93"
      />
      <circle
        cx="12"
        cy="12"
        r="1.6"
        stroke="currentColor"
        strokeOpacity="0.34"
        strokeWidth="1.25"
      />
      <path
        d="M12 10.2V4.8"
        stroke="var(--skeu-dial-arc)"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
    </svg>
  )
}

export { Spinner }
