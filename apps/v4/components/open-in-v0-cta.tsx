import { cn } from "cn"

import { Button } from "@/styles/base-nova/ui/button"

export function OpenInV0Cta({ className }: React.ComponentProps<"div">) {
  return (
    <div
      className={cn(
        "skeu-chassis skeu-grain group relative flex flex-col gap-2 rounded-2xl p-5 text-sm text-card-foreground",
        className
      )}
    >
      <div className="relative z-[2] text-[0.9375rem] leading-snug font-medium tracking-[-0.015em] text-balance group-hover:underline">
        Deploy your skeucn app on Vercel
      </div>
      <div className="relative z-[2] text-[0.8125rem] text-muted-foreground">
        Fast global edge hosting for tactile Next.js interfaces.
      </div>
      <div className="relative z-[2] text-[0.8125rem] text-muted-foreground">
        Ship matte alabaster and velvety graphite experiences with zero config.
      </div>
      <Button variant="secondary" size="sm" className="relative z-[2] mt-2 w-fit">
        Deploy Now
      </Button>
      <a
        href="https://vercel.com/new?utm_source=skeucn_site&utm_medium=web&utm_campaign=docs_cta_deploy_now_callout"
        target="_blank"
        rel="noreferrer"
        className="absolute inset-0 z-[3]"
      >
        <span className="sr-only">Deploy to Vercel</span>
      </a>
    </div>
  )
}
