"use client"

import * as React from "react"
import { Home, Mail, Music, Sparkles } from "lucide-react"
import { MagneticDock, type DockItemData } from "@/components/ui/magnetic-dock"

// lucide dropped brand icons, so GitHub and X are inline
function GithubIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden className={className}>
      <path d="M8 0c4.42 0 8 3.58 8 8a8.01 8.01 0 0 1-5.45 7.59c-.4.08-.55-.17-.55-.38 0-.27.01-1.13.01-2.2 0-.75-.25-1.23-.54-1.48 1.78-.2 3.65-.88 3.65-3.95 0-.88-.31-1.59-.82-2.15.08-.2.36-1.02-.08-2.12 0 0-.67-.22-2.2.82a7.6 7.6 0 0 0-4 0c-1.53-1.04-2.2-.82-2.2-.82-.44 1.1-.16 1.92-.08 2.12-.51.56-.82 1.27-.82 2.15 0 3.06 1.86 3.75 3.64 3.95-.23.2-.44.55-.51 1.07-.46.21-1.61.55-2.33-.66-.15-.24-.6-.83-1.23-.82-.67.01-.27.38.01.53.34.19.73.9.82 1.13.16.45.68 1.31 2.69.94 0 .67.01 1.3.01 1.49 0 .21-.15.45-.55.38A8 8 0 0 1 0 8c0-4.42 3.58-8 8-8Z" />
    </svg>
  )
}

function XIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={className}>
      <path d="M18.9 2H22l-7.1 8.1L23.2 22h-6.6l-5.1-6.7L5.6 22H2.4l7.6-8.7L1.2 2h6.7l4.6 6.1L18.9 2Zm-1.1 18h1.7L7.3 3.7H5.5L17.8 20Z" />
    </svg>
  )
}

const SECTIONS = [
  { id: "home", label: "Home", icon: Home },
  { id: "work", label: "Work", icon: Sparkles },
  { id: "listening", label: "Listening", icon: Music },
] as const

const LINKS = [
  { id: "github", label: "GitHub", icon: GithubIcon, href: "https://github.com/beardcodes" },
  { id: "x", label: "X", icon: XIcon, href: "https://x.com/beardcodes" },
  { id: "mail", label: "Email", icon: Mail, href: "mailto:beardnetworks@gmail.com" },
] as const

export function PortfolioDock() {
  const [active, setActive] = React.useState<string>("home")

  // highlight whichever section is closest to the top of the viewport
  React.useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
        if (visible) setActive(visible.target.id)
      },
      { rootMargin: "-20% 0px -60% 0px", threshold: [0.1, 0.5, 1] }
    )
    SECTIONS.forEach(({ id }) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [])

  const items: DockItemData[] = [
    ...SECTIONS.map(({ id, label, icon: Icon }) => ({
      id,
      label,
      icon: <Icon className="h-5 w-5" />,
      isActive: active === id,
      onClick: () =>
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" }),
    })),
    ...LINKS.map(({ id, label, icon: Icon, href }) => ({
      id,
      label,
      icon: <Icon className="h-5 w-5" />,
      onClick: () => window.open(href, "_blank", "noopener,noreferrer"),
    })),
  ]

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-4 z-50 flex justify-center px-4">
      <MagneticDock
        items={items}
        variant="glass"
        position="bottom"
        iconSize={44}
        maxScale={1.8}
        className="pointer-events-auto"
      />
    </div>
  )
}
