import { registryItemSchema, type Registry } from "shadcn/schema"

import { fonts } from "@/registry/fonts"
import { SKEU_STYLE_CSS, SKEU_STYLE_CSS_VARS } from "@/registry/skeu-style"

import { blocks } from "./blocks/_registry"
import { components } from "./components/_registry"
import { examples } from "./examples/_registry"
import { hooks } from "./hooks/_registry"
import { internal } from "./internal/_registry"
import { lib } from "./lib/_registry"
import { ui } from "./ui/_registry"

// Shared between index and style.
const RADIX_STYLE = {
  type: "registry:style",
  dependencies: ["class-variance-authority", "cn", "lucide-react", "radix-ui"],
  devDependencies: ["tw-animate-css", "shadcn"],
  registryDependencies: ["utils"],
  css: SKEU_STYLE_CSS,
  cssVars: SKEU_STYLE_CSS_VARS,
  files: [],
}

export const registry = {
  name: "shadcn/ui",
  homepage: "https://ui.shadcn.com",
  items: registryItemSchema.array().parse([
    {
      name: "index",
      ...RADIX_STYLE,
    },
    {
      name: "style",
      ...RADIX_STYLE,
    },
    ...ui,
    ...examples,
    ...lib,
    ...components,
    ...internal,
    ...blocks,
    ...hooks,
    ...fonts,
  ]),
} satisfies Registry
