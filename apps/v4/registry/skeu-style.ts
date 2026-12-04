import type { RegistryItem } from "shadcn/schema"

// Canonical skeucn Precision Hardware UI tokens and Tailwind v4 @utility
// primitives exported via registry:style items so external CLI installs receive
// the full Light (Studio Matte Alabaster) & Dark (Anodized Graphite) material
// physics engine out of the box.
export const SKEU_STYLE_CSS_VARS: NonNullable<RegistryItem["cssVars"]> = {
  theme: {
    "--color-skeu-slot": "var(--skeu-slot)",
    "--color-skeu-well": "var(--skeu-well)",
    "--color-skeu-canvas": "var(--skeu-canvas)",
    "--color-skeu-panel": "var(--skeu-panel)",
    "--color-skeu-raised": "var(--skeu-raised)",
    "--color-skeu-plate": "var(--skeu-plate)",
    "--color-skeu-ink-surface": "var(--skeu-ink-surface)",
    "--color-skeu-accent": "var(--skeu-accent)",
    "--color-skeu-emerald": "var(--skeu-emerald)",
    "--color-skeu-emerald-rim": "var(--skeu-emerald-rim)",
    "--color-skeu-amber": "var(--skeu-amber)",
    "--color-skeu-crimson": "var(--skeu-crimson)",
    "--color-skeu-filament": "var(--skeu-filament)",
  },
  light: {
    "skeu-slot": "#C7C9CF",
    "skeu-well": "#E6E8EC",
    "skeu-canvas": "#ECEEF1",
    "skeu-panel": "#F7F8FA",
    "skeu-raised": "#FFFFFF",
    "skeu-plate": "rgba(250, 251, 253, 0.86)",
    "skeu-ink-surface": "#272A30",
    "skeu-accent": "#E24608",
    "skeu-accent-hover": "#EE5214",
    "skeu-accent-edge": "#A82E02",
    "skeu-emerald": "#228B6B",
    "skeu-emerald-rim": "#35B28C",
    "skeu-amber": "#C87606",
    "skeu-crimson": "#C43030",
    "skeu-filament": "#FFF6E5",
    "skeu-led-emerald": "#2FB88E",
    "skeu-led-orange": "#E24608",
    "skeu-led-amber": "#E59216",
    "skeu-led-red": "#D93838",
    "skeu-led-off-bg": "#B2B6BF",
    "skeu-led-off-shadow":
      "inset 0 1px 1.5px rgba(17, 20, 28, 0.34), 0 0.5px 0 rgba(255, 255, 255, 0.85)",
    "skeu-grain-opacity": "0.012",
    "skeu-ease-press": "cubic-bezier(0.2, 0.9, 0.3, 1)",
    "skeu-ease-release": "cubic-bezier(0.22, 1.18, 0.36, 1)",
    "skeu-ease-detent": "cubic-bezier(0.32, 0.72, 0, 1)",
    "skeu-ease-tray": "cubic-bezier(0.16, 1, 0.3, 1)",
    "skeu-chassis-bg":
      "linear-gradient(180deg, #FDFDFE 0%, #F7F8FA 44%, #F0F2F5 100%)",
    "skeu-chassis-border": "rgba(17, 22, 32, 0.075)",
    "skeu-chassis-shadow":
      "inset 0 1px 0 rgba(255, 255, 255, 1), inset 0 -1px 0 rgba(17, 22, 32, 0.04), 0 1px 2px rgba(17, 22, 32, 0.055), 0 6px 16px -4px rgba(17, 22, 32, 0.065), 0 18px 38px -12px rgba(17, 22, 32, 0.09)",
    "skeu-surface-bg":
      "linear-gradient(180deg, #FFFFFF 0%, #F8F9FB 52%, #ECEFF4 100%)",
    "skeu-surface-bg-hover":
      "linear-gradient(180deg, #FFFFFF 0%, #FBFCFE 52%, #F2F4F8 100%)",
    "skeu-surface-shadow":
      "inset 0 1px 0 rgba(255, 255, 255, 1), inset 0 -1.5px 0 rgba(17, 22, 32, 0.085), inset 0 0 0 1px rgba(17, 22, 32, 0.085), 0 1px 2px rgba(17, 22, 32, 0.09), 0 4px 9px -2px rgba(17, 22, 32, 0.07)",
    "skeu-surface-shadow-hover":
      "inset 0 1px 0 rgba(255, 255, 255, 1), inset 0 -1.5px 0 rgba(17, 22, 32, 0.10), inset 0 0 0 1px rgba(17, 22, 32, 0.11), 0 2px 4px rgba(17, 22, 32, 0.10), 0 6px 12px -2px rgba(17, 22, 32, 0.08)",
    "skeu-surface-shadow-active":
      "inset 0 2px 3.5px rgba(17, 22, 32, 0.14), inset 0 -0.5px 0 rgba(255, 255, 255, 0.72), inset 0 0 0 1px rgba(17, 22, 32, 0.11), 0 0.5px 1px rgba(17, 22, 32, 0.05)",
    "skeu-primary-bg":
      "linear-gradient(180deg, #3D414A 0%, #2C3037 48%, #1E2127 100%)",
    "skeu-primary-bg-hover":
      "linear-gradient(180deg, #464B55 0%, #343841 48%, #24282F 100%)",
    "skeu-primary-fg": "#F8F9FB",
    "skeu-primary-shadow":
      "inset 0 1px 0.5px rgba(255, 255, 255, 0.22), inset 0 -2px 1px rgba(0, 0, 0, 0.48), inset 0 0 0 1px rgba(0, 0, 0, 0.28), 0 1.5px 2.5px rgba(17, 22, 32, 0.26), 0 5px 12px -2px rgba(17, 22, 32, 0.20)",
    "skeu-primary-shadow-active":
      "inset 0 2.5px 4.5px rgba(0, 0, 0, 0.58), inset 0 -0.5px 0 rgba(255, 255, 255, 0.08), inset 0 0 0 1px rgba(0, 0, 0, 0.36), 0 0.5px 1px rgba(17, 22, 32, 0.16)",
    "skeu-accent-bg":
      "linear-gradient(180deg, #EE5618 0%, #DC4106 50%, #C03103 100%)",
    "skeu-accent-bg-hover":
      "linear-gradient(180deg, #F56122 0%, #E5480C 50%, #CA3605 100%)",
    "skeu-accent-shadow":
      "inset 0 1px 0.5px rgba(255, 230, 210, 0.48), inset 0 -2px 1px rgba(110, 22, 0, 0.38), inset 0 0 0 1px rgba(130, 28, 0, 0.22), 0 1.5px 2.5px rgba(24, 14, 10, 0.24), 0 5px 12px -2px rgba(180, 50, 8, 0.24)",
    "skeu-accent-shadow-active":
      "inset 0 2.5px 4.5px rgba(88, 16, 0, 0.48), inset 0 -0.5px 0 rgba(255, 220, 195, 0.18), inset 0 0 0 1px rgba(115, 24, 0, 0.28), 0 0.5px 1px rgba(18, 16, 14, 0.14)",
    "skeu-destructive-bg":
      "linear-gradient(180deg, #E24C4C 0%, #CD3434 50%, #B32323 100%)",
    "skeu-destructive-bg-hover":
      "linear-gradient(180deg, #EB5656 0%, #D83B3B 50%, #BF2929 100%)",
    "skeu-destructive-shadow":
      "inset 0 1px 0.5px rgba(255, 226, 226, 0.42), inset 0 -2px 1px rgba(72, 10, 10, 0.38), inset 0 0 0 1px rgba(110, 18, 18, 0.24), 0 1.5px 2.5px rgba(17, 20, 28, 0.22), 0 5px 12px -2px rgba(160, 30, 30, 0.20)",
    "skeu-destructive-shadow-active":
      "inset 0 2.5px 4.5px rgba(60, 10, 10, 0.50), inset 0 0 0 1px rgba(100, 16, 16, 0.30), 0 0.5px 1px rgba(17, 20, 28, 0.14)",
    "skeu-well-bg":
      "linear-gradient(180deg, #E3E5EA 0%, #ECEEF2 45%, #F2F4F7 100%)",
    "skeu-well-border": "rgba(17, 22, 32, 0.085)",
    "skeu-well-shadow":
      "inset 0 2px 3.5px rgba(17, 22, 32, 0.095), inset 0 0.5px 1px rgba(17, 22, 32, 0.06), 0 1px 0 rgba(255, 255, 255, 0.98)",
    "skeu-well-focus-bg": "linear-gradient(180deg, #F3F4F7 0%, #F8F9FB 100%)",
    "skeu-well-focus-border": "rgba(39, 42, 48, 0.28)",
    "skeu-well-focus-shadow":
      "inset 0 1.5px 2.5px rgba(17, 22, 32, 0.06), 0 0 0 2px rgba(39, 42, 48, 0.16), 0 0 0 4px rgba(39, 42, 48, 0.06)",
    "skeu-well-invalid-bg":
      "linear-gradient(180deg, #F1E6E7 0%, #F7EFF0 100%)",
    "skeu-well-invalid-border": "rgba(196, 48, 48, 0.48)",
    "skeu-well-invalid-shadow":
      "inset 0 2px 3.5px rgba(150, 32, 32, 0.11), 0 1px 0 rgba(255, 255, 255, 0.95)",
    "skeu-slot-bg": "linear-gradient(180deg, #C2C5CC 0%, #CFD2D8 100%)",
    "skeu-slot-shadow":
      "inset 0 1.5px 2.5px rgba(17, 22, 32, 0.22), inset 0 0 0 0.5px rgba(17, 22, 32, 0.10), 0 1px 0 rgba(255, 255, 255, 0.95)",
    "skeu-glass-bg":
      "linear-gradient(160deg, rgba(255, 255, 255, 0.92) 0%, rgba(246, 248, 251, 0.85) 55%, rgba(238, 241, 246, 0.89) 100%)",
    "skeu-glass-border": "rgba(17, 22, 32, 0.095)",
    "skeu-glass-shadow":
      "inset 0 1px 0 rgba(255, 255, 255, 1), inset 0 0 0 0.5px rgba(255, 255, 255, 0.78), 0 2px 4px rgba(17, 22, 32, 0.07), 0 10px 24px -6px rgba(17, 22, 32, 0.12), 0 24px 48px -14px rgba(17, 22, 32, 0.15)",
    "skeu-kbd-bg":
      "linear-gradient(180deg, #FFFFFF 0%, #F5F6F9 55%, #E7E9EF 100%)",
    "skeu-kbd-fg": "#343740",
    "skeu-kbd-shadow":
      "inset 0 1px 0 rgba(255, 255, 255, 1), inset 0 -2px 0 rgba(17, 22, 32, 0.14), inset 0 0 0 1px rgba(17, 22, 32, 0.11), 0 1.5px 2px rgba(17, 22, 32, 0.11)",
    "skeu-brushed-bg":
      "repeating-linear-gradient(90deg, rgba(255, 255, 255, 0.35) 0px, rgba(255, 255, 255, 0.35) 1px, rgba(17, 22, 32, 0.025) 1px, rgba(17, 22, 32, 0.025) 2px), linear-gradient(180deg, #FBFBFD 0%, #F1F3F7 50%, #E7E9EF 100%)",
    "skeu-knurl-dark": "rgba(17, 22, 32, 0.24)",
    "skeu-knurl-light": "rgba(255, 255, 255, 0.72)",
    "skeu-bezel-shadow":
      "inset 0 1px 0 rgba(255, 255, 255, 0.92), inset 0 0 0 1.5px rgba(17, 22, 32, 0.12), 0 1px 2.5px rgba(17, 22, 32, 0.11), 0 4px 10px -2px rgba(17, 22, 32, 0.08)",
    "skeu-vu-tick-color": "rgba(17, 22, 32, 0.11)",
    "skeu-shimmer-gradient":
      "linear-gradient(105deg, transparent 20%, rgba(255, 255, 255, 0.72) 48%, rgba(255, 255, 255, 0.85) 52%, transparent 80%)",
    "skeu-dial-track": "rgba(17, 22, 32, 0.13)",
    "skeu-dial-arc": "#272A30",
    "skeu-annunciator-color": "#272A30",
    "skeu-annunciator-glow": "rgba(39, 42, 48, 0.22)",
    "skeu-seam-dark": "rgba(17, 22, 32, 0.09)",
    "skeu-seam-light": "rgba(255, 255, 255, 0.94)",
    "skeu-focus-ring": "rgba(39, 42, 48, 0.58)",
    "skeu-focus-bloom": "rgba(39, 42, 48, 0.14)",
  },
  dark: {
    "skeu-slot": "#07080B",
    "skeu-well": "#0C0E12",
    "skeu-canvas": "#131518",
    "skeu-panel": "#1E2227",
    "skeu-raised": "#2A2F37",
    "skeu-plate": "rgba(30, 34, 40, 0.85)",
    "skeu-ink-surface": "#ECEFF4",
    "skeu-accent": "#EA5114",
    "skeu-accent-hover": "#F55F22",
    "skeu-accent-edge": "#9A2A02",
    "skeu-emerald": "#45C19F",
    "skeu-emerald-rim": "#5BD4B2",
    "skeu-amber": "#F0A636",
    "skeu-crimson": "#E04F4F",
    "skeu-filament": "#FFF3DC",
    "skeu-led-emerald": "#45C19F",
    "skeu-led-orange": "#F05A1A",
    "skeu-led-amber": "#F0A636",
    "skeu-led-red": "#EE5555",
    "skeu-led-off-bg": "#323740",
    "skeu-led-off-shadow":
      "inset 0 1px 1.5px rgba(0, 0, 0, 0.85), 0 0.5px 0 rgba(255, 255, 255, 0.08)",
    "skeu-grain-opacity": "0.020",
    "skeu-chassis-bg":
      "linear-gradient(180deg, #252A30 0%, #1E2227 46%, #191D22 100%)",
    "skeu-chassis-border": "rgba(255, 255, 255, 0.085)",
    "skeu-chassis-shadow":
      "inset 0 1px 0 rgba(255, 255, 255, 0.125), inset 0 -1px 0 rgba(0, 0, 0, 0.42), 0 1px 2px rgba(0, 0, 0, 0.48), 0 8px 20px -6px rgba(0, 0, 0, 0.44), 0 20px 42px -12px rgba(0, 0, 0, 0.60)",
    "skeu-surface-bg":
      "linear-gradient(180deg, #343A43 0%, #2A2F37 50%, #22262D 100%)",
    "skeu-surface-bg-hover":
      "linear-gradient(180deg, #3C434D 0%, #313740 50%, #272C34 100%)",
    "skeu-surface-shadow":
      "inset 0 1px 0 rgba(255, 255, 255, 0.145), inset 0 -1.5px 0 rgba(0, 0, 0, 0.45), inset 0 0 0 1px rgba(255, 255, 255, 0.065), 0 1.5px 3px rgba(0, 0, 0, 0.52), 0 5px 12px -3px rgba(0, 0, 0, 0.44)",
    "skeu-surface-shadow-hover":
      "inset 0 1px 0 rgba(255, 255, 255, 0.18), inset 0 -1.5px 0 rgba(0, 0, 0, 0.48), inset 0 0 0 1px rgba(255, 255, 255, 0.095), 0 2px 5px rgba(0, 0, 0, 0.58), 0 7px 16px -3px rgba(0, 0, 0, 0.50)",
    "skeu-surface-shadow-active":
      "inset 0 2.5px 4.5px rgba(0, 0, 0, 0.65), inset 0 -0.5px 0 rgba(255, 255, 255, 0.05), inset 0 0 0 1px rgba(255, 255, 255, 0.04), 0 0.5px 1.5px rgba(0, 0, 0, 0.40)",
    "skeu-primary-bg":
      "linear-gradient(180deg, #F3F5F9 0%, #E4E8EF 50%, #D3D8E2 100%)",
    "skeu-primary-bg-hover":
      "linear-gradient(180deg, #FAFBFE 0%, #ECF0F6 50%, #DCE1EA 100%)",
    "skeu-primary-fg": "#121418",
    "skeu-primary-shadow":
      "inset 0 1px 0 rgba(255, 255, 255, 0.98), inset 0 -2px 1px rgba(0, 0, 0, 0.18), inset 0 0 0 1px rgba(255, 255, 255, 0.28), 0 1.5px 3px rgba(0, 0, 0, 0.56), 0 6px 14px -2px rgba(0, 0, 0, 0.50)",
    "skeu-primary-shadow-active":
      "inset 0 2px 4px rgba(0, 0, 0, 0.26), inset 0 -0.5px 0 rgba(255, 255, 255, 0.50), 0 0.5px 1.5px rgba(0, 0, 0, 0.44)",
    "skeu-accent-bg":
      "linear-gradient(180deg, #F0581A 0%, #DA4208 50%, #BE3103 100%)",
    "skeu-accent-bg-hover":
      "linear-gradient(180deg, #F86426 0%, #E64B0F 50%, #CA3705 100%)",
    "skeu-accent-shadow":
      "inset 0 1px 0.5px rgba(255, 228, 206, 0.44), inset 0 -2px 1px rgba(92, 16, 0, 0.50), inset 0 0 0 1px rgba(125, 24, 0, 0.28), 0 2px 3.5px rgba(0, 0, 0, 0.58), 0 6px 14px -2px rgba(0, 0, 0, 0.52)",
    "skeu-accent-shadow-active":
      "inset 0 2.5px 5px rgba(70, 12, 0, 0.62), inset 0 0 0 1px rgba(100, 20, 0, 0.34), 0 0.5px 1.5px rgba(0, 0, 0, 0.46)",
    "skeu-destructive-bg":
      "linear-gradient(180deg, #E55252 0%, #CF3737 50%, #B32525 100%)",
    "skeu-destructive-bg-hover":
      "linear-gradient(180deg, #EE5D5D 0%, #DA4040 50%, #BF2B2B 100%)",
    "skeu-destructive-shadow":
      "inset 0 1px 0.5px rgba(255, 222, 222, 0.34), inset 0 -2px 1px rgba(60, 8, 8, 0.52), inset 0 0 0 1px rgba(100, 16, 16, 0.30), 0 2px 3.5px rgba(0, 0, 0, 0.56), 0 6px 14px -2px rgba(0, 0, 0, 0.50)",
    "skeu-destructive-shadow-active":
      "inset 0 2.5px 5px rgba(48, 6, 6, 0.64), inset 0 0 0 1px rgba(90, 14, 14, 0.34), 0 0.5px 1.5px rgba(0, 0, 0, 0.44)",
    "skeu-well-bg":
      "linear-gradient(180deg, #07080B 0%, #0C0E12 52%, #12151A 100%)",
    "skeu-well-border": "rgba(255, 255, 255, 0.065)",
    "skeu-well-shadow":
      "inset 0 2.5px 5px rgba(0, 0, 0, 0.86), inset 0 1px 1.5px rgba(0, 0, 0, 0.68), 0 1px 0 rgba(255, 255, 255, 0.075)",
    "skeu-well-focus-bg":
      "linear-gradient(180deg, #080A0D 0%, #0E1116 55%, #14181E 100%)",
    "skeu-well-focus-border": "rgba(69, 193, 159, 0.68)",
    "skeu-well-focus-shadow":
      "inset 0 2.5px 5px rgba(0, 0, 0, 0.86), 0 0 0 1.5px rgba(69, 193, 159, 0.72), 0 0 10px -1px rgba(69, 193, 159, 0.28)",
    "skeu-well-invalid-bg":
      "linear-gradient(180deg, #160B0C 0%, #1A0F11 55%, #1F1315 100%)",
    "skeu-well-invalid-border": "rgba(224, 79, 79, 0.52)",
    "skeu-well-invalid-shadow":
      "inset 0 2.5px 5px rgba(0, 0, 0, 0.86), 0 0 0 1px rgba(224, 79, 79, 0.25), 0 1px 0 rgba(255, 255, 255, 0.05)",
    "skeu-slot-bg": "linear-gradient(180deg, #050608 0%, #0B0D11 100%)",
    "skeu-slot-shadow":
      "inset 0 2px 3.5px rgba(0, 0, 0, 0.96), inset 0 0 0 0.5px rgba(0, 0, 0, 0.85), 0 1px 0 rgba(255, 255, 255, 0.07)",
    "skeu-glass-bg":
      "linear-gradient(160deg, rgba(42, 47, 55, 0.88) 0%, rgba(28, 32, 38, 0.84) 55%, rgba(22, 25, 30, 0.90) 100%)",
    "skeu-glass-border": "rgba(255, 255, 255, 0.11)",
    "skeu-glass-shadow":
      "inset 0 1px 0 rgba(255, 255, 255, 0.16), inset 0 -1px 0 rgba(0, 0, 0, 0.45), 0 2px 6px rgba(0, 0, 0, 0.55), 0 12px 28px -6px rgba(0, 0, 0, 0.60), 0 26px 56px -14px rgba(0, 0, 0, 0.72)",
    "skeu-kbd-bg":
      "linear-gradient(180deg, #353B44 0%, #2A2F37 55%, #20242B 100%)",
    "skeu-kbd-fg": "#D5DAE2",
    "skeu-kbd-shadow":
      "inset 0 1px 0 rgba(255, 255, 255, 0.14), inset 0 -2px 0 rgba(0, 0, 0, 0.58), inset 0 0 0 1px rgba(255, 255, 255, 0.08), 0 1.5px 3px rgba(0, 0, 0, 0.55)",
    "skeu-brushed-bg":
      "repeating-linear-gradient(90deg, rgba(255, 255, 255, 0.045) 0px, rgba(255, 255, 255, 0.045) 1px, rgba(0, 0, 0, 0.14) 1px, rgba(0, 0, 0, 0.14) 2px), linear-gradient(180deg, #2D323A 0%, #242830 50%, #1D2127 100%)",
    "skeu-knurl-dark": "rgba(0, 0, 0, 0.62)",
    "skeu-knurl-light": "rgba(255, 255, 255, 0.18)",
    "skeu-bezel-shadow":
      "inset 0 1px 0 rgba(255, 255, 255, 0.18), inset 0 0 0 1.5px rgba(255, 255, 255, 0.09), 0 1.5px 3.5px rgba(0, 0, 0, 0.58), 0 5px 12px -2px rgba(0, 0, 0, 0.46)",
    "skeu-vu-tick-color": "rgba(255, 255, 255, 0.08)",
    "skeu-shimmer-gradient":
      "linear-gradient(105deg, transparent 20%, rgba(255, 255, 255, 0.08) 48%, rgba(255, 255, 255, 0.14) 52%, transparent 80%)",
    "skeu-dial-track": "rgba(255, 255, 255, 0.13)",
    "skeu-dial-arc": "#45C19F",
    "skeu-annunciator-color": "#45C19F",
    "skeu-annunciator-glow": "rgba(69, 193, 159, 0.45)",
    "skeu-seam-dark": "rgba(0, 0, 0, 0.58)",
    "skeu-seam-light": "rgba(255, 255, 255, 0.075)",
    "skeu-focus-ring": "rgba(69, 193, 159, 0.82)",
    "skeu-focus-bloom": "rgba(69, 193, 159, 0.24)",
  },
}

export const SKEU_STYLE_CSS: NonNullable<RegistryItem["css"]> = {
  '@import "tw-animate-css"': {},
  '@import "shadcn/tailwind.css"': {},
  "@layer base": {
    "*": {
      "@apply border-border outline-ring/50": {},
    },
    body: {
      "@apply bg-background text-foreground": {},
    },
  },
  "@keyframes skeu-shimmer": {
    "0%": { transform: "translateX(-100%)" },
    "100%": { transform: "translateX(100%)" },
  },
  "@keyframes skeu-dial-spin": {
    to: { transform: "rotate(360deg)" },
  },
  "@keyframes skeu-detent-pop": {
    "0%": { transform: "scale(0.76)", opacity: "0.4" },
    "65%": { transform: "scale(1.06)", opacity: "1" },
    "100%": { transform: "scale(1)", opacity: "1" },
  },
  "@keyframes skeu-led-pulse": {
    "0%, 100%": { opacity: "1", filter: "brightness(1)" },
    "50%": { opacity: "0.72", filter: "brightness(0.88)" },
  },
  "@keyframes skeu-caret-pulse": {
    "0%, 45%, 100%": { opacity: "1" },
    "55%, 90%": { opacity: "0" },
  },
  "@utility skeu-grain": {
    isolation: "isolate",
    "&:where(:not(.fixed):not(.absolute):not(.sticky))": {
      position: "relative",
    },
    "&::before": {
      content: '""',
      position: "absolute",
      inset: "0",
      "border-radius": "inherit",
      "background-image":
        'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 180 180\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'n\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.95\' numOctaves=\'2\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23n)\'/%3E%3C/svg%3E")',
      "background-repeat": "repeat",
      "background-size": "160px 160px",
      opacity: "var(--skeu-grain-opacity)",
      "pointer-events": "none",
      "z-index": "-1",
    },
  },
  "@utility skeu-chassis": {
    "background-image": "var(--skeu-chassis-bg)",
    "background-color": "var(--skeu-panel)",
    border: "1px solid var(--skeu-chassis-border)",
    "box-shadow": "var(--skeu-chassis-shadow)",
  },
  "@utility skeu-surface": {
    "background-image": "var(--skeu-surface-bg)",
    "background-color": "var(--skeu-raised)",
    border: "0",
    "box-shadow": "var(--skeu-surface-shadow)",
  },
  "@utility skeu-surface-hover": {
    "background-image": "var(--skeu-surface-bg-hover)",
    "box-shadow": "var(--skeu-surface-shadow-hover)",
  },
  "@utility skeu-surface-active": {
    "box-shadow": "var(--skeu-surface-shadow-active)",
  },
  "@utility skeu-keycap-primary": {
    border: "0",
    "background-image": "var(--skeu-primary-bg)",
    color: "var(--skeu-primary-fg)",
    "box-shadow": "var(--skeu-primary-shadow)",
    "&:hover:not(:disabled):not([data-disabled])": {
      "background-image": "var(--skeu-primary-bg-hover)",
    },
    "&:active:not(:disabled):not([data-disabled])": {
      "box-shadow": "var(--skeu-primary-shadow-active)",
    },
  },
  "@utility skeu-keycap-accent": {
    border: "0",
    "background-image": "var(--skeu-accent-bg)",
    color: "#ffffff",
    "text-shadow": "0 1px 1px rgba(100, 20, 0, 0.28)",
    "box-shadow": "var(--skeu-accent-shadow)",
    "&:hover:not(:disabled):not([data-disabled])": {
      "background-image": "var(--skeu-accent-bg-hover)",
    },
    "&:active:not(:disabled):not([data-disabled])": {
      "box-shadow": "var(--skeu-accent-shadow-active)",
    },
  },
  "@utility skeu-keycap-destructive": {
    border: "0",
    "background-image": "var(--skeu-destructive-bg)",
    color: "#ffffff",
    "text-shadow": "0 1px 1px rgba(72, 10, 10, 0.28)",
    "box-shadow": "var(--skeu-destructive-shadow)",
    "&:hover:not(:disabled):not([data-disabled])": {
      "background-image": "var(--skeu-destructive-bg-hover)",
    },
    "&:active:not(:disabled):not([data-disabled])": {
      "box-shadow": "var(--skeu-destructive-shadow-active)",
    },
  },
  "@utility skeu-keycap-dish": {
    "&:where(:not(.fixed):not(.absolute):not(.sticky))": {
      position: "relative",
    },
    "&::after": {
      content: '""',
      position: "absolute",
      inset: "2px 3px 3px 3px",
      "border-radius": "inherit",
      background:
        "radial-gradient(120% 90% at 50% 42%, rgba(0, 0, 0, 0.04) 0%, rgba(0, 0, 0, 0.012) 58%, rgba(255, 255, 255, 0.11) 100%)",
      "pointer-events": "none",
    },
  },
  "@utility skeu-kbd": {
    border: "0",
    "background-image": "var(--skeu-kbd-bg)",
    color: "var(--skeu-kbd-fg)",
    "box-shadow": "var(--skeu-kbd-shadow)",
  },
  "@utility skeu-well": {
    "background-image": "var(--skeu-well-bg)",
    "background-color": "var(--skeu-well)",
    border: "1px solid var(--skeu-well-border)",
    "box-shadow": "var(--skeu-well-shadow)",
  },
  "@utility skeu-well-focus": {
    "background-image": "var(--skeu-well-focus-bg)",
    "border-color": "var(--skeu-well-focus-border)",
    "box-shadow": "var(--skeu-well-focus-shadow)",
  },
  "@utility skeu-well-invalid": {
    "background-image": "var(--skeu-well-invalid-bg)",
    "border-color": "var(--skeu-well-invalid-border)",
    "box-shadow": "var(--skeu-well-invalid-shadow)",
  },
  "@utility skeu-slot": {
    "background-image": "var(--skeu-slot-bg)",
    "background-color": "var(--skeu-slot)",
    border: "0",
    "box-shadow": "var(--skeu-slot-shadow)",
  },
  "@utility skeu-glass": {
    "background-image": "var(--skeu-glass-bg)",
    "background-color": "var(--skeu-plate)",
    border: "1px solid var(--skeu-glass-border)",
    "box-shadow": "var(--skeu-glass-shadow)",
    "backdrop-filter": "blur(18px) saturate(165%)",
    "-webkit-backdrop-filter": "blur(18px) saturate(165%)",
  },
  "@utility skeu-brushed": {
    "background-image": "var(--skeu-brushed-bg)",
  },
  "@utility skeu-knurled-v": {
    "background-image":
      "repeating-linear-gradient(180deg, var(--skeu-knurl-dark) 0px, var(--skeu-knurl-dark) 1px, var(--skeu-knurl-light) 1px, var(--skeu-knurl-light) 2px, transparent 2px, transparent 3.5px)",
  },
  "@utility skeu-knurled-h": {
    "background-image":
      "repeating-linear-gradient(90deg, var(--skeu-knurl-dark) 0px, var(--skeu-knurl-dark) 1px, var(--skeu-knurl-light) 1px, var(--skeu-knurl-light) 2px, transparent 2px, transparent 3.5px)",
  },
  "@utility skeu-seam-h": {
    height: "2px",
    width: "100%",
    "background-image":
      "linear-gradient(180deg, var(--skeu-seam-dark) 0 1px, var(--skeu-seam-light) 1px 2px)",
  },
  "@utility skeu-seam-v": {
    width: "2px",
    height: "100%",
    "background-image":
      "linear-gradient(90deg, var(--skeu-seam-dark) 0 1px, var(--skeu-seam-light) 1px 2px)",
  },
  "@utility skeu-seam-top": {
    "border-top": "1px solid var(--skeu-seam-dark)",
    "box-shadow": "inset 0 1px 0 var(--skeu-seam-light)",
  },
  "@utility skeu-seam-bottom": {
    "border-bottom": "1px solid var(--skeu-seam-dark)",
    "box-shadow": "0 1px 0 var(--skeu-seam-light)",
  },
  "@utility skeu-bezel": {
    "box-shadow": "var(--skeu-bezel-shadow)",
  },
  "@utility skeu-rubber": {
    "background-image": "linear-gradient(180deg, #2E323A 0%, #22262C 100%)",
    "box-shadow":
      "inset 0 1px 0 rgba(255, 255, 255, 0.09), inset 0 -1px 0 rgba(0, 0, 0, 0.48), 0 1px 2px rgba(0, 0, 0, 0.24)",
  },
  "@utility skeu-vu-ticks": {
    "background-image":
      "repeating-linear-gradient(90deg, transparent 0 11px, var(--skeu-vu-tick-color) 11px 12px), var(--skeu-slot-bg)",
  },
  "@utility skeu-skeleton-well": {
    overflow: "hidden",
    "background-image": "var(--skeu-well-bg)",
    "background-color": "var(--skeu-well)",
    border: "1px solid var(--skeu-well-border)",
    "box-shadow": "var(--skeu-well-shadow)",
    "&:where(:not(.fixed):not(.absolute):not(.sticky))": {
      position: "relative",
    },
    "&::after": {
      content: '""',
      position: "absolute",
      inset: "0",
      "background-image": "var(--skeu-shimmer-gradient)",
      animation: "skeu-shimmer 1.85s linear infinite",
      "pointer-events": "none",
    },
  },
  "@utility skeu-spinner-dial": {
    "border-radius": "9999px",
    border: "2px solid var(--skeu-dial-track)",
    "border-top-color": "var(--skeu-dial-arc)",
    "box-shadow":
      "inset 0 1px 1.5px rgba(0, 0, 0, 0.16), 0 0.5px 0 rgba(255, 255, 255, 0.45)",
    animation: "skeu-dial-spin 0.85s linear infinite",
  },
  "@utility skeu-annunciator": {
    "&:where(:not(.fixed):not(.absolute):not(.sticky))": {
      position: "relative",
    },
    "&::before": {
      content: '""',
      position: "absolute",
      left: "10px",
      top: "10px",
      bottom: "10px",
      width: "3px",
      "border-radius": "9999px",
      "background-color": "var(--skeu-annunciator-color)",
      "box-shadow": "0 0 7px var(--skeu-annunciator-glow)",
      "pointer-events": "none",
    },
  },
  "@utility skeu-press": {
    "transition-property": "transform, box-shadow, opacity, border-color",
    "transition-duration": "165ms",
    "transition-timing-function": "var(--skeu-ease-release)",
    '&:active:not(:disabled):not([data-disabled]):not([aria-haspopup="menu"]):not([aria-haspopup="listbox"])':
      {
        transform: "translateY(1.25px)",
        "transition-duration": "50ms",
        "transition-timing-function": "var(--skeu-ease-press)",
      },
  },
  "@utility skeu-focus-halo": {
    "&:focus-visible": {
      outline: "none",
      "box-shadow":
        "0 0 0 2px var(--skeu-panel), 0 0 0 4px var(--skeu-focus-ring), 0 0 12px 0 var(--skeu-focus-bloom)",
    },
  },
  "@utility skeu-detent-pop": {
    animation: "skeu-detent-pop 160ms var(--skeu-ease-release)",
  },
  "@utility skeu-caret-pulse": {
    animation: "skeu-caret-pulse 1s steps(1, end) infinite",
  },
  "@utility skeu-led-pulse": {
    animation: "skeu-led-pulse 2.4s ease-in-out infinite",
  },
  "@utility skeu-led": {
    display: "inline-block",
    "flex-shrink": "0",
    width: "5px",
    height: "5px",
    "border-radius": "9999px",
    "vertical-align": "middle",
    "&:where(:not(.fixed):not(.absolute):not(.sticky))": {
      position: "relative",
    },
    '&[data-led="emerald"]': {
      background:
        "radial-gradient(circle at 35% 30%, #B8F5E2 0%, var(--skeu-led-emerald) 55%, #1A7A5E 100%)",
      "box-shadow":
        "0 0 0 1px rgba(0, 0, 0, 0.22), 0 0 5px rgba(69, 193, 159, 0.55)",
    },
    '&[data-led="orange"]': {
      background:
        "radial-gradient(circle at 35% 30%, #FFD4B8 0%, var(--skeu-led-orange) 55%, #A12A02 100%)",
      "box-shadow":
        "0 0 0 1px rgba(0, 0, 0, 0.24), 0 0 5px rgba(226, 70, 8, 0.48)",
    },
    '&[data-led="amber"]': {
      background:
        "radial-gradient(circle at 35% 30%, #FFEBC4 0%, var(--skeu-led-amber) 55%, #9B5804 100%)",
      "box-shadow":
        "0 0 0 1px rgba(0, 0, 0, 0.24), 0 0 5px rgba(240, 166, 54, 0.48)",
    },
    '&[data-led="red"]': {
      background:
        "radial-gradient(circle at 35% 30%, #FFC7C7 0%, var(--skeu-led-red) 55%, #8F1B1B 100%)",
      "box-shadow":
        "0 0 0 1px rgba(0, 0, 0, 0.25), 0 0 5px rgba(224, 79, 79, 0.50)",
    },
    '&[data-led="warm"]': {
      background:
        "radial-gradient(circle at 35% 30%, #FFFFFF 0%, var(--skeu-filament) 60%, #D9C39E 100%)",
      "box-shadow":
        "0 0 0 1px rgba(0, 0, 0, 0.20), 0 0 5px rgba(255, 243, 220, 0.55)",
    },
    '&[data-led="off"]': {
      "background-color": "var(--skeu-led-off-bg)",
      "box-shadow": "var(--skeu-led-off-shadow)",
    },
  },
  "@utility skeu-led-emerald": {
    background:
      "radial-gradient(circle at 35% 30%, #B8F5E2 0%, var(--skeu-led-emerald) 55%, #1A7A5E 100%)",
    "box-shadow":
      "0 0 0 1px rgba(0, 0, 0, 0.22), 0 0 5px rgba(69, 193, 159, 0.55)",
  },
  "@utility skeu-led-orange": {
    background:
      "radial-gradient(circle at 35% 30%, #FFD4B8 0%, var(--skeu-led-orange) 55%, #A12A02 100%)",
    "box-shadow":
      "0 0 0 1px rgba(0, 0, 0, 0.24), 0 0 5px rgba(226, 70, 8, 0.48)",
  },
  "@utility skeu-led-amber": {
    background:
      "radial-gradient(circle at 35% 30%, #FFEBC4 0%, var(--skeu-led-amber) 55%, #9B5804 100%)",
    "box-shadow":
      "0 0 0 1px rgba(0, 0, 0, 0.24), 0 0 5px rgba(240, 166, 54, 0.48)",
  },
  "@utility skeu-led-red": {
    background:
      "radial-gradient(circle at 35% 30%, #FFC7C7 0%, var(--skeu-led-red) 55%, #8F1B1B 100%)",
    "box-shadow":
      "0 0 0 1px rgba(0, 0, 0, 0.25), 0 0 5px rgba(224, 79, 79, 0.50)",
  },
  "@utility skeu-led-warm": {
    background:
      "radial-gradient(circle at 35% 30%, #FFFFFF 0%, var(--skeu-filament) 60%, #D9C39E 100%)",
    "box-shadow":
      "0 0 0 1px rgba(0, 0, 0, 0.20), 0 0 5px rgba(255, 243, 220, 0.55)",
  },
  "@utility skeu-led-off": {
    "background-color": "var(--skeu-led-off-bg)",
    "box-shadow": "var(--skeu-led-off-shadow)",
  },
  "@utility skeu-led-bar": {
    width: "3px",
    "border-radius": "9999px",
    "flex-shrink": "0",
  },
  "@media (prefers-reduced-motion: reduce)": {
    ".skeu-press, .skeu-press:active, [data-slot=\"button\"], [data-slot=\"button\"]:active":
      {
        transform: "none !important",
        transition: "none !important",
      },
  },
}
