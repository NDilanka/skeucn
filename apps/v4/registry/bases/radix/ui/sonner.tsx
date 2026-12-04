"use client"

import { cva } from "class-variance-authority"
import { cn } from "cn"
import { useTheme } from "next-themes"
import { Toaster as Sonner, type ToasterProps } from "sonner"

import { IconPlaceholder } from "@/app/(create)/components/icon-placeholder"

const sonnerToastVariants = cva("", {
  variants: {
    slot: {
      toast: "cn-toast",
      title: "cn-toast-title",
      description: "cn-toast-description",
      action: "cn-toast-action",
      cancel: "cn-toast-cancel",
      close: "cn-toast-close",
    },
  },
})

const Toaster = ({ toastOptions, style, ...props }: ToasterProps) => {
  const { theme = "system" } = useTheme()

  return (
    <Sonner
      theme={theme as ToasterProps["theme"]}
      className="toaster group"
      icons={{
        success: (
          <IconPlaceholder
            lucide="CircleCheckIcon"
            tabler="IconCircleCheck"
            hugeicons="CheckmarkCircle02Icon"
            phosphor="CheckCircleIcon"
            remixicon="RiCheckboxCircleLine"
            className="size-4 text-[var(--skeu-emerald)]"
          />
        ),
        info: (
          <IconPlaceholder
            lucide="InfoIcon"
            tabler="IconInfoCircle"
            hugeicons="InformationCircleIcon"
            phosphor="InfoIcon"
            remixicon="RiInformationLine"
            className="size-4 text-[var(--skeu-accent)]"
          />
        ),
        warning: (
          <IconPlaceholder
            lucide="TriangleAlertIcon"
            tabler="IconAlertTriangle"
            hugeicons="Alert02Icon"
            phosphor="WarningIcon"
            remixicon="RiErrorWarningLine"
            className="size-4 text-[var(--skeu-amber)]"
          />
        ),
        error: (
          <IconPlaceholder
            lucide="OctagonXIcon"
            tabler="IconAlertOctagon"
            hugeicons="MultiplicationSignCircleIcon"
            phosphor="XCircleIcon"
            remixicon="RiCloseCircleLine"
            className="size-4 text-[var(--skeu-crimson)]"
          />
        ),
        loading: (
          <IconPlaceholder
            lucide="Loader2Icon"
            tabler="IconLoader"
            hugeicons="Loading03Icon"
            phosphor="SpinnerIcon"
            remixicon="RiLoaderLine"
            className="size-4 animate-spin text-muted-foreground"
          />
        ),
      }}
      style={
        {
          "--normal-bg": "var(--popover)",
          "--normal-text": "var(--popover-foreground)",
          "--normal-border": "var(--border)",
          "--border-radius": "var(--radius)",
          ...style,
        } as React.CSSProperties
      }
      toastOptions={{
        ...toastOptions,
        classNames: {
          ...toastOptions?.classNames,
          toast: cn(
            sonnerToastVariants({ slot: "toast" }),
            toastOptions?.classNames?.toast
          ),
          title: cn(
            sonnerToastVariants({ slot: "title" }),
            toastOptions?.classNames?.title
          ),
          description: cn(
            sonnerToastVariants({ slot: "description" }),
            toastOptions?.classNames?.description
          ),
          actionButton: cn(
            sonnerToastVariants({ slot: "action" }),
            toastOptions?.classNames?.actionButton
          ),
          cancelButton: cn(
            sonnerToastVariants({ slot: "cancel" }),
            toastOptions?.classNames?.cancelButton
          ),
          closeButton: cn(
            sonnerToastVariants({ slot: "close" }),
            toastOptions?.classNames?.closeButton
          ),
        },
      }}
      {...props}
    />
  )
}

export { Toaster }
