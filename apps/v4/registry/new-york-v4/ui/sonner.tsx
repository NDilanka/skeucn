"use client"

import { cn } from "cn"
import {
  CircleCheckIcon,
  InfoIcon,
  Loader2Icon,
  OctagonXIcon,
  TriangleAlertIcon,
} from "lucide-react"
import { useTheme } from "next-themes"
import { Toaster as Sonner, type ToasterProps } from "sonner"

const Toaster = ({ toastOptions, style, ...props }: ToasterProps) => {
  const { theme = "system" } = useTheme()

  return (
    <Sonner
      theme={theme as ToasterProps["theme"]}
      className="toaster group"
      icons={{
        success: (
          <CircleCheckIcon className="size-4 text-[var(--skeu-emerald)]" />
        ),
        info: <InfoIcon className="size-4 text-[var(--skeu-accent)]" />,
        warning: (
          <TriangleAlertIcon className="size-4 text-[var(--skeu-amber)]" />
        ),
        error: <OctagonXIcon className="size-4 text-[var(--skeu-crimson)]" />,
        loading: (
          <Loader2Icon className="size-4 animate-spin text-muted-foreground" />
        ),
      }}
      toastOptions={{
        ...toastOptions,
        classNames: {
          ...toastOptions?.classNames,
          toast: cn(
            "group toast skeu-chassis skeu-grain skeu-annunciator skeu-focus-halo rounded-2xl! pl-5! text-popover-foreground! [--skeu-annunciator-color:var(--skeu-emerald)] [--skeu-annunciator-glow:rgba(69,193,159,0.45)] data-[type=error]:[--skeu-annunciator-color:var(--skeu-led-red)] data-[type=error]:[--skeu-annunciator-glow:rgba(224,79,79,0.55)] data-[type=info]:[--skeu-annunciator-color:var(--skeu-accent)] data-[type=info]:[--skeu-annunciator-glow:rgba(226,70,8,0.45)] data-[type=success]:[--skeu-annunciator-color:var(--skeu-led-emerald)] data-[type=success]:[--skeu-annunciator-glow:rgba(69,193,159,0.55)] data-[type=warning]:[--skeu-annunciator-color:var(--skeu-led-amber)] data-[type=warning]:[--skeu-annunciator-glow:rgba(240,166,54,0.55)]",
            toastOptions?.classNames?.toast
          ),
          title: cn(
            "text-[0.8125rem] font-medium tracking-[-0.01em] text-foreground",
            toastOptions?.classNames?.title
          ),
          description: cn(
            "text-xs leading-relaxed text-muted-foreground",
            toastOptions?.classNames?.description
          ),
          actionButton: cn(
            "skeu-keycap-primary skeu-press h-7 rounded-[7px] px-2.5 text-xs font-medium",
            toastOptions?.classNames?.actionButton
          ),
          cancelButton: cn(
            "skeu-surface skeu-press h-7 rounded-[7px] px-2.5 text-xs font-medium text-foreground",
            toastOptions?.classNames?.cancelButton
          ),
          closeButton: cn(
            "skeu-surface skeu-press skeu-focus-halo size-6 rounded-full text-muted-foreground hover:text-foreground",
            toastOptions?.classNames?.closeButton
          ),
        },
      }}
      style={
        {
          "--normal-bg": "var(--skeu-panel)",
          "--normal-text": "var(--popover-foreground)",
          "--normal-border": "var(--skeu-chassis-border)",
          "--border-radius": "16px",
          ...style,
        } as React.CSSProperties
      }
      {...props}
    />
  )
}

export { Toaster }
