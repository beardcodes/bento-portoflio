import { ArrowUpRight, MapPin } from "lucide-react"

import { PortfolioDock } from "@/components/portfolio-dock"
import { BorderBeam } from "@/components/ui/border-beam"
import { GithubCalendar } from "@/components/ui/github-calendar"
import { HyperText } from "@/components/ui/hyper-text"
import { MusicPlayer } from "@/components/ui/music-player"
import { NoiseTexture } from "@/components/ui/noise-texture"
import { ShowcaseCardCompact } from "@/components/ui/showcase-card"
import {
  SpotlightCard,
  SpotlightCardContent,
} from "@/components/ui/spotlight-card"
import { TextAnimate } from "@/components/ui/text-animate"

// ---- edit me -------------------------------------------------------------
const PROFILE = {
  name: "beardnetworks",
  role: "Full-stack engineer",
  location: "Remote",
  tagline:
    "I build fast, tactile interfaces and the systems behind them. Currently shipping things on the web.",
  github: "beardcodes",
  email: "beardnetworks@gmail.com",
}

const STACK = [
  "TypeScript",
  "React",
  "Next.js",
  "Node",
  "Postgres",
  "Tailwind",
  "Rust",
  "Docker",
]

const PROJECTS = [
  {
    heading: "Bento Portfolio",
    description: "This site. Next.js 16, Tailwind v4, componentry registry.",
    imageUrl: "/projects/one.svg",
    href: "https://github.com/beardcodes",
  },
  {
    heading: "BankConvert",
    description: "SaaS that turns bank statement PDFs into clean CSV/Excel.",
    imageUrl: "/projects/bankconvert.svg",
    href: "https://bankconvert.org",
  },
  {
    heading: "KitaPhone",
    description: "SaaS phone system — numbers, routing, and call handling.",
    imageUrl: "/projects/kitaphone.svg",
    href: "https://kitaphone.com",
  },
]

const NOW_PLAYING = {
  src: "https://www.youtube.com/watch?v=jfKfPfyJRdk",
  coverArt: "/cover.svg",
}
// --------------------------------------------------------------------------

const TILE =
  "relative overflow-hidden rounded-3xl border border-border bg-card"

export default function Home() {
  return (
    <div className="relative min-h-full">
      <NoiseTexture
        className="pointer-events-none fixed inset-0 z-0"
        opacity={0.18}
        grain="fine"
        blend="soft-light"
      />

      <main className="relative z-10 mx-auto w-full max-w-5xl px-4 pb-40 pt-16 sm:px-6 sm:pt-24">
        {/* ---- hero + intro ------------------------------------------- */}
        <section id="home" className="scroll-mt-24">
          <div className="grid gap-4 md:grid-cols-3">
            <div className={`${TILE} p-8 md:col-span-2`}>
              <BorderBeam colorFrom="#7cf7c4" colorTo="#3b82f6" duration={12} />
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
                {PROFILE.role}
              </p>
              <HyperText
                text={PROFILE.name}
                className="mt-4 text-4xl font-semibold tracking-tight text-foreground sm:text-6xl"
              />
              <TextAnimate
                by="word"
                animation="blurInUp"
                className="mt-5 max-w-md text-base leading-relaxed text-muted-foreground"
              >
                {PROFILE.tagline}
              </TextAnimate>
              <div className="mt-8 flex flex-wrap items-center gap-3 text-sm">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex items-center gap-1.5 rounded-full bg-accent px-4 py-2 font-medium text-[#09090b] transition-transform hover:-translate-y-0.5"
                >
                  Get in touch <ArrowUpRight className="h-4 w-4" />
                </a>
                <a
                  href={`https://github.com/${PROFILE.github}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-border px-4 py-2 text-muted-foreground transition-colors hover:text-foreground"
                >
                  GitHub <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>

            <div className="grid gap-4">
              <SpotlightCard
                className={`${TILE} flex-1`}
                spotlightColor="rgba(124, 247, 196, 0.18)"
              >
                <SpotlightCardContent>
                  <div className="flex items-center gap-2">
                    <span className="relative flex h-2 w-2">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-70" />
                      <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
                    </span>
                    <span className="text-sm text-foreground">
                      Available for work
                    </span>
                  </div>
                  <p className="mt-2 flex items-center gap-1.5 text-sm text-muted-foreground">
                    <MapPin className="h-3.5 w-3.5" /> {PROFILE.location}
                  </p>
                </SpotlightCardContent>
              </SpotlightCard>

              <div className={`${TILE} p-6`}>
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
                  Stack
                </p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {STACK.map((item) => (
                    <li
                      key={item}
                      className="rounded-full border border-border px-3 py-1 text-xs text-muted-foreground"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* ---- work ---------------------------------------------------- */}
        <section id="work" className="mt-4 scroll-mt-24">
          <SectionLabel>Selected work</SectionLabel>
          <div className="grid gap-4 md:grid-cols-3">
            {PROJECTS.map((project) => (
              <a
                key={project.heading}
                href={project.href}
                target="_blank"
                rel="noopener noreferrer"
                className="block"
              >
                <ShowcaseCardCompact
                  heading={project.heading}
                  description={project.description}
                  imageUrl={project.imageUrl}
                  imageAlt={project.heading}
                  className="h-full border border-border"
                />
              </a>
            ))}
          </div>
        </section>

        {/* ---- github activity ---------------------------------------- */}
        <section id="activity" className="mt-4 scroll-mt-24">
          <SectionLabel>Activity</SectionLabel>
          <div className={`${TILE} p-6`}>
            <div className="thin-scroll overflow-x-auto pb-2">
              <GithubCalendar
                username={PROFILE.github}
                colorSchema="green"
                shape="squircle"
                variant="city-lights"
                glowIntensity={6}
              />
            </div>
          </div>
        </section>

        {/* ---- listening + contact ------------------------------------ */}
        <section id="listening" className="mt-4 scroll-mt-24">
          <SectionLabel>Off the clock</SectionLabel>
          <div className="grid gap-4 md:grid-cols-3">
            <div className={`${TILE} p-6 md:col-span-1`}>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
                Now playing
              </p>
              <MusicPlayer
                className="mt-4"
                src={NOW_PLAYING.src}
                coverArt={NOW_PLAYING.coverArt}
              />
            </div>

            <SpotlightCard
              className={`${TILE} md:col-span-2`}
              spotlightColor="rgba(124, 247, 196, 0.14)"
            >
              <SpotlightCardContent className="flex h-full flex-col justify-between p-8">
                <div>
                  <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
                    Contact
                  </p>
                  <h2 className="mt-4 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                    Got something worth building?
                  </h2>
                </div>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="mt-8 inline-flex w-fit items-center gap-1.5 text-sm text-accent hover:underline"
                >
                  {PROFILE.email} <ArrowUpRight className="h-4 w-4" />
                </a>
              </SpotlightCardContent>
            </SpotlightCard>
          </div>
        </section>
      </main>

      <PortfolioDock />
    </div>
  )
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="mb-3 mt-10 font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
      {children}
    </h2>
  )
}
