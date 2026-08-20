import { NotFoundGlitch } from "@/components/motion/not-found/glitch"

export default function NotFound() {
  return (
    <main className="flex flex-1 items-center justify-center py-16">
      <NotFoundGlitch
        description="That route moved, vanished, or never existed. The rest of the site is still here."
        homeHref="/"
        homeLabel="Back home"
        browseHref="https://github.com/beardcodes"
        browseLabel="GitHub"
      />
    </main>
  )
}
