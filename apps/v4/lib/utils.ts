import { siteConfig } from "@/lib/config"

export { cn } from "cn"

export function absoluteUrl(path: string) {
  return `${process.env.NEXT_PUBLIC_APP_URL || siteConfig.url}${path}`
}
