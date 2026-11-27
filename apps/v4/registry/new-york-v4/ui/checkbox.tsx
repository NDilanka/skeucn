"use client"

import * as React from "react"
import { cn } from "cn"
import { CheckIcon } from "lucide-react"
import { Checkbox as CheckboxPrimitive } from "radix-ui"

function Checkbox({
  className,
  ...props
}: React.ComponentProps<typeof CheckboxPrimitive.Root>) {
  return (
    <CheckboxPrimitive.Root
      data-slot="checkbox"
      className={cn(
        "peer relative inline-flex size-[17px] shrink-0 cursor-pointer items-center justify-center rounded-[5px] border-0 outline-none select-none",
        "transition-[box-shadow,transform,background-color] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)]",
        // Unchecked: carved recessed debossed mini-well
        "bg-gradient-to-b from-[#EAECEF] to-[#F3F4F6]",
        "shadow-[inset_0_1.5px_2.5px_rgba(17,20,28,0.11),inset_0_0_0_1px_rgba(17,20,28,0.09),0_1px_0_rgba(255,255,255,0.96)]",
        "dark:from-[#090A0C] dark:to-[#13161A]",
        "dark:shadow-[inset_0_1.5px_3px_rgba(0,0,0,0.85),inset_0_0_0_1px_rgba(255,255,255,0.075),0_1px_0_rgba(255,255,255,0.06)]",
        // Checked: extrudes cleanly into satin matte charcoal (light) / satin pearl (dark)
        "data-[state=checked]:from-[#3B3E46] data-[state=checked]:via-[#2C2F36] data-[state=checked]:to-[#1F2127] data-[state=checked]:text-[#F8F9FA]",
        "data-[state=checked]:shadow-[inset_0_1px_0.5px_rgba(255,255,255,0.20),inset_0_-1px_1px_rgba(0,0,0,0.42),inset_0_0_0_1px_rgba(0,0,0,0.24),0_1px_2px_rgba(17,20,28,0.20)]",
        "dark:data-[state=checked]:from-[#EFF2F6] dark:data-[state=checked]:via-[#E3E7ED] dark:data-[state=checked]:to-[#D5DAE2] dark:data-[state=checked]:text-[#14161A]",
        "dark:data-[state=checked]:shadow-[inset_0_1px_0_rgba(255,255,255,0.95),inset_0_-1px_1px_rgba(0,0,0,0.14),0_1px_2.5px_rgba(0,0,0,0.52)]",
        // Indeterminate state
        "data-[state=indeterminate]:from-[#3B3E46] data-[state=indeterminate]:to-[#1F2127] data-[state=indeterminate]:text-[#F8F9FA]",
        "dark:data-[state=indeterminate]:from-[#EFF2F6] dark:data-[state=indeterminate]:to-[#D5DAE2] dark:data-[state=indeterminate]:text-[#14161A]",
        // Focus & invalid & disabled
        "focus-visible:ring-2 focus-visible:ring-foreground/30 focus-visible:ring-offset-2 focus-visible:ring-offset-background dark:focus-visible:ring-[#45C19F]/60",
        "aria-invalid:shadow-[inset_0_1.5px_2.5px_rgba(150,38,38,0.14),inset_0_0_0_1px_rgba(196,69,69,0.50),0_1px_0_rgba(255,255,255,0.94)]",
        "dark:aria-invalid:shadow-[inset_0_1.5px_3px_rgba(0,0,0,0.85),inset_0_0_0_1px_rgba(212,85,85,0.55),0_1px_0_rgba(255,255,255,0.05)]",
        "disabled:cursor-not-allowed disabled:opacity-45",
        className
      )}
      {...props}
    >
      <CheckboxPrimitive.Indicator
        data-slot="checkbox-indicator"
        className="grid place-content-center text-current transition-none"
      >
        <CheckIcon className="size-3 stroke-[2.5]" />
      </CheckboxPrimitive.Indicator>
    </CheckboxPrimitive.Root>
  )
}

export { Checkbox }
