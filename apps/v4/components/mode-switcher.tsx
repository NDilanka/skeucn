"use client"

import * as React from "react"
import Script from "next/script"
import { cn } from "cn"
import { MoonIcon, SunIcon } from "lucide-react"
import { useTheme } from "next-themes"

import { useMetaColor } from "@/hooks/use-meta-color"
import { type Button } from "@/registry/new-york-v4/ui/button"

export const DARK_MODE_FORWARD_TYPE = "dark-mode-forward"

export function ModeSwitcher({
  className,
}: {
  variant?: React.ComponentProps<typeof Button>["variant"]
  className?: React.ComponentProps<typeof Button>["className"]
}) {
  const { setTheme, resolvedTheme } = useTheme()
  const { setMetaColor, metaColor } = useMetaColor()

  React.useEffect(() => {
    setMetaColor(metaColor)
  }, [metaColor, setMetaColor])

  const toggleTheme = React.useCallback(() => {
    setTheme(resolvedTheme === "dark" ? "light" : "dark")
  }, [resolvedTheme, setTheme])

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label="Toggle Alabaster and Graphite theme"
      title="Toggle Alabaster / Graphite (D)"
      className={cn(
        "group/toggle extend-touch-target relative inline-flex h-[28px] w-[52px] shrink-0 cursor-pointer items-center justify-between rounded-full border-0 p-[3px] outline-none select-none",
        "bg-gradient-to-b from-[#DCDDE1] to-[#E5E6EA]",
        "shadow-[inset_0_1.5px_3px_rgba(17,20,28,0.11),inset_0_0_0_1px_rgba(17,20,28,0.055),0_1px_0_rgba(255,255,255,0.95)]",
        "dark:from-[#0C0E12] dark:to-[#12151A]",
        "dark:shadow-[inset_0_2px_4px_rgba(0,0,0,0.85),inset_0_0_0_1px_rgba(255,255,255,0.06),0_1px_0_rgba(255,255,255,0.055)]",
        "focus-visible:ring-2 focus-visible:ring-ring/45 focus-visible:ring-offset-2 focus-visible:ring-offset-background",
        className
      )}
    >
      {/* Sliding satin puck — CSS dark: driven for zero hydration flicker */}
      <span
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute top-[3px] left-[3px] size-[22px] rounded-full border-0",
          "bg-gradient-to-b from-[#FFFFFF] via-[#F9FAFC] to-[#EFF1F5]",
          "shadow-[inset_0_1px_0_rgba(255,255,255,1),inset_0_0_0_1px_rgba(17,20,28,0.06),0_1px_2.5px_rgba(17,20,28,0.14)]",
          "dark:translate-x-[24px] dark:from-[#30353C] dark:via-[#282D33] dark:to-[#22262C]",
          "dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.14),inset_0_0_0_1px_rgba(255,255,255,0.075),0_2px_5px_rgba(0,0,0,0.55)]",
          "transition-transform duration-[190ms] ease-[cubic-bezier(0.32,0.72,0,1)]"
        )}
      />
      <span className="relative z-[1] flex size-[22px] items-center justify-center text-[#222428] dark:text-[#6E727A]">
        <SunIcon className="size-3" />
      </span>
      <span className="relative z-[1] flex size-[22px] items-center justify-center text-[#7A7D85] dark:text-[#F2F5F7]">
        <MoonIcon className="size-3" />
      </span>
      <span className="sr-only">Toggle theme</span>
    </button>
  )
}

export function DarkModeScript() {
  return (
    // eslint-disable-next-line @next/next/no-before-interactive-script-outside-document
    <Script
      id="dark-mode-listener"
      strategy="beforeInteractive"
      dangerouslySetInnerHTML={{
        __html: `
            (function() {
              // Forward D key
              document.addEventListener('keydown', function(e) {
                if ((e.key === 'd' || e.key === 'D') && !e.metaKey && !e.ctrlKey && !e.altKey) {
                  if (
                    (e.target instanceof HTMLElement && e.target.isContentEditable) ||
                    e.target instanceof HTMLInputElement ||
                    e.target instanceof HTMLTextAreaElement ||
                    e.target instanceof HTMLSelectElement
                  ) {
                    return;
                  }
                  e.preventDefault();
                  if (window.parent && window.parent !== window) {
                    window.parent.postMessage({
                      type: '${DARK_MODE_FORWARD_TYPE}',
                      key: e.key
                    }, '*');
                  }
                }
              });

            })();
          `,
      }}
    />
  )
}
