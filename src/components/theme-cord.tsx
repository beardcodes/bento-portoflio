"use client"

import { useEffect, useState } from "react"
import { PullCord } from "pullcord"
import "pullcord/pullcord.css"

// ponytail: no persistence, no system-preference sync — add localStorage if the
// theme needs to survive a reload.
export function ThemeCord() {
  const [dark, setDark] = useState(false)

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark)
  }, [dark])

  return (
    <PullCord
      onPull={() => setDark((d) => !d)}
      pulled={!dark}
      ariaLabel="Toggle theme"
    />
  )
}
