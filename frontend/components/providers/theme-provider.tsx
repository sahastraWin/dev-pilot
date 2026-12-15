"use client"

import * as React from "react"
import { ThemeProvider as NextThemesProvider } from "next-themes"

// next-themes 0.4.x renders an inline <script> that React 19 warns about on the
// client. The warning is dev-only and harmless (the script already ran during
// SSR), so filter just that one message.
if (typeof window !== "undefined" && process.env.NODE_ENV !== "production") {
  const w = window as unknown as { __themeScriptWarnPatched?: boolean }
  if (!w.__themeScriptWarnPatched) {
    w.__themeScriptWarnPatched = true
    const originalError = console.error
    console.error = (...args: unknown[]) => {
      if (
        typeof args[0] === "string" &&
        args[0].includes("Encountered a script tag while rendering React component")
      ) {
        return
      }
      originalError.apply(console, args)
    }
  }
}

export function ThemeProvider({
  children,
  ...props
}: React.ComponentProps<typeof NextThemesProvider>) {
  return <NextThemesProvider {...props}>{children}</NextThemesProvider>
}
