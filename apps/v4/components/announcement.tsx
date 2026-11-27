import Link from "next/link"
import { ArrowRightIcon } from "lucide-react"

import { Badge } from "@/registry/new-york-v4/ui/badge"

export function Announcement() {
  return (
    <Badge
      asChild
      variant="secondary"
      className="skeu-surface skeu-press h-7 gap-2 rounded-full border-0 px-3 text-xs font-medium text-foreground"
    >
      <Link href="/docs/components">
        <span aria-hidden="true" className="skeu-led skeu-led-emerald" />
        Alabaster &amp; Graphite — 65 Tactile Components
        <ArrowRightIcon className="size-3.5 text-muted-foreground" />
      </Link>
    </Badge>
  )
}
