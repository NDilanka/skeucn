"use client"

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
          <CircleCheckIcon className="size-4 text-[#2FA884] dark:text-[#45C19F]" />
        ),
        info: <InfoIcon className="size-4 text-foreground/75" />,
        warning: <TriangleAlertIcon className="size-4 text-[#E24608]" />,
        error: (
          <OctagonXIcon className="size-4 text-[#C93535] dark:text-[#F07878]" />
        ),
        loading: (
          <Loader2Icon className="size-4 animate-spin text-muted-foreground" />
        ),
      }}
      toastOptions={{
        ...toastOptions,
        classNames: {
          toast:
            "group toast skeu-chassis rounded-[12px]! border! border-black/[0.075]! bg-gradient-to-b! from-[#FFFFFF]! via-[#F9FAFC]! to-[#F3F4F7]! text-foreground! shadow-[inset_0_1px_0_rgba(255,255,255,0.98),0_4px_12px_rgba(17,20,28,0.08),0_14px_30px_-8px_rgba(17,20,28,0.14)]! dark:border-white/[0.085]! dark:from-[#262B31]! dark:via-[#21252A]! dark:to-[#1C2024]! dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_4px_14px_rgba(0,0,0,0.52),0_18px_38px_-10px_rgba(0,0,0,0.68)]!",
          title: "text-[0.8125rem]! font-medium! tracking-[-0.01em]!",
          description: "text-xs! text-muted-foreground!",
          actionButton:
            "rounded-[7px]! border-0! bg-gradient-to-b! from-[#3B3E46]! to-[#1F2127]! text-[#F8F9FA]! font-medium! shadow-[inset_0_1px_0_rgba(255,255,255,0.18),0_1px_2px_rgba(17,20,28,0.22)]! dark:from-[#EFF2F6]! dark:to-[#D5DAE2]! dark:text-[#14161A]!",
          cancelButton:
            "rounded-[7px]! border! border-black/[0.09]! bg-transparent! text-foreground/80! dark:border-white/[0.10]!",
          ...toastOptions?.classNames,
        },
      }}
      style={
        {
          "--normal-bg": "var(--popover)",
          "--normal-text": "var(--popover-foreground)",
          "--normal-border": "var(--border)",
          "--border-radius": "12px",
          ...style,
        } as React.CSSProperties
      }
      {...props}
    />
  )
}

export { Toaster }
