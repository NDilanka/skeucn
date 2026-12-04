import * as React from "react"
import Link from "next/link"

import { siteConfig } from "@/lib/config"
import { Icons } from "@/components/icons"
import { Button } from "@/registry/new-york-v4/ui/button"
import { Skeleton } from "@/registry/new-york-v4/ui/skeleton"

export function GitHubLink() {
  return (
    <Button asChild size="sm" variant="ghost" className="h-8 shadow-none">
      <Link href={siteConfig.links.github} target="_blank" rel="noreferrer">
        <Icons.gitHub />
        <React.Suspense fallback={<Skeleton className="h-4 w-[42px]" />}>
          <StarsCount />
        </React.Suspense>
      </Link>
    </Button>
  )
}

export async function StarsCount() {
  const repoPath = siteConfig.links.github
    .replace(/^https?:\/\/github\.com\//, "")
    .replace(/\/+$/, "")

  try {
    const headers: HeadersInit = {
      Accept: "application/vnd.github+json",
    }
    if (process.env.GITHUB_TOKEN) {
      headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`
    }

    const data = await fetch(`https://api.github.com/repos/${repoPath}`, {
      headers,
      next: { revalidate: 300 },
    })

    if (!data.ok) {
      return null
    }

    const json = await data.json()
    const count = json?.stargazers_count
    if (typeof count !== "number") {
      return null
    }

    const formattedCount =
      count >= 1000
        ? `${(count / 1000).toFixed(1).replace(/\.0$/, "")}k`
        : count.toLocaleString()

    return (
      <span className="w-fit text-xs text-muted-foreground tabular-nums">
        {formattedCount}
      </span>
    )
  } catch {
    return null
  }
}
