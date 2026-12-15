"use client"

import * as React from "react"
import { Check, Monitor, Palette } from "lucide-react"
import { useTheme } from "next-themes"

import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuGroup,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

// Each swatch previews the theme's surface (left) and accent (right).
const THEMES = [
  { id: "light", label: "Light", hint: "Chart-paper white", bg: "#fbfdfd", accent: "#0f8f86" },
  { id: "dark", label: "Dark", hint: "Instrument panel", bg: "#161c1f", accent: "#4fd1c5" },
  { id: "dusk", label: "Dusk Cream", hint: "Warm evening paper", bg: "#f3e9d6", accent: "#c0622f" },
  { id: "strawberry", label: "Strawberry", hint: "Soft cream & crimson", bg: "#fdf0f1", accent: "#d9304f" },
  { id: "nightflight", label: "Night Flight", hint: "Navy with amber glow", bg: "#0f1428", accent: "#f2b630" },
] as const

function Swatch({ bg, accent }: { bg: string; accent: string }) {
  return (
    <span
      aria-hidden
      className="relative inline-flex size-5 shrink-0 overflow-hidden rounded-full ring-1 ring-foreground/15"
      style={{ background: bg }}
    >
      <span
        className="absolute inset-y-0 right-0 w-1/2"
        style={{ background: accent }}
      />
    </span>
  )
}

export function ModeToggle() {
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = React.useState(false)
  React.useEffect(() => setMounted(true), [])
  const active = mounted ? theme : undefined

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button variant="outline" size="icon" aria-label="Change theme">
            <Palette className="size-4" />
          </Button>
        }
      />
      <DropdownMenuContent align="end" className="min-w-56">
        <DropdownMenuGroup>
          <DropdownMenuLabel>Theme</DropdownMenuLabel>
        </DropdownMenuGroup>
        {THEMES.map((t) => (
          <DropdownMenuItem key={t.id} onClick={() => setTheme(t.id)}>
            <Swatch bg={t.bg} accent={t.accent} />
            <span className="flex flex-1 flex-col leading-tight">
              <span>{t.label}</span>
              <span className="text-xs text-muted-foreground">{t.hint}</span>
            </span>
            {active === t.id && <Check className="size-4 text-primary" />}
          </DropdownMenuItem>
        ))}
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={() => setTheme("system")}>
          <Monitor className="size-5 p-0.5 text-muted-foreground" />
          <span className="flex-1">Match system</span>
          {active === "system" && <Check className="size-4 text-primary" />}
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
