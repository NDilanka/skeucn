const appUrl = process.env.NEXT_PUBLIC_APP_URL || "https://skeucn.vercel.app"

export const siteConfig = {
  name: "skeucn",
  url: appUrl,
  ogImage: `${appUrl}/opengraph-image.png`,
  description:
    "Sleek tactile skeuomorphic components in matte alabaster and velvety graphite. Machined, accessible primitives with code you can customize, extend, and own.",
  links: {
    twitter: "https://twitter.com/skeucn",
    github: "https://github.com/NDilanka/skeucn",
  },
  navItems: [
    {
      href: "/",
      label: "Home",
    },
    {
      href: "/docs/installation",
      label: "Docs",
    },
    {
      href: "/docs/components",
      label: "Components",
    },
    {
      href: "/blocks",
      label: "Blocks",
    },
    {
      href: "/charts/area",
      label: "Charts",
    },
    {
      href: "/docs/directory",
      label: "Directory",
    },
    {
      href: "/typeset",
      label: "Typeset",
    },
    {
      href: "/create",
      label: "Create",
    },
  ],
}

export const META_THEME_COLORS = {
  light: "#EEEEF0",
  dark: "#141619",
}
