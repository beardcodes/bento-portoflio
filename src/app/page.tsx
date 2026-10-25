"use client"

import { ArrowUpRight } from "lucide-react"

import AppleDock from "@/components/shadcn-space/apple-dock/apple-dock-02"
import { GithubCalendar } from "@/components/grootstudio/github-calendar"
import { BlogsSection } from "@/components/blogs-section"
import { ARTICLES as POSTS } from "@/content/articles"
import { FlagMy4x3 } from "@/components/icons/flag/my-4x3"
import { SimpleIconsGithub } from "@/components/icons/simple-icons/github"
import { SimpleIconsLinkedin } from "@/components/icons/simple-icons/linkedin"
import { SimpleIconsX } from "@/components/icons/simple-icons/x"

// ---- edit me -------------------------------------------------------------
const PROFILE = {
  name: "Zakarya El Quaroui",
  tagline: "I build stuff online and write on LinkedIn",
  location: "Currently living in Malaysia",
  photo: "/profile-pic.jpg",
  stat: "1,815 followers on LinkedIn",
  email: "beardnetworks@gmail.com",
  github: "beardcodes",
  linkedin: "https://www.linkedin.com/in/zakaryaelquaroui",
  x: "https://x.com/elquaraoui",
}

const PROJECTS = [
  {
    name: "BankConvert",
    status: "Live",
    description:
      "Turns bank statement PDFs into clean CSV/Excel, ready for accounting.",
    metric: "In beta",
    href: "https://bankconvert.org",
  },
  {
    name: "KitaPhone",
    status: "Live",
    description:
      "Browser-based international calling — no app, no SIM, just open and call.",
    metric: "Building",
    href: "https://kitaphone.com",
  },
  {
    name: "Bento Portfolio",
    status: "Live",
    description: "This site. Next.js 16, Tailwind v4, shadcn registries.",
    metric: "Open source",
    href: "https://github.com/beardcodes",
  },
]

const EXPERIENCE = [
  {
    company: "BankConvert",
    role: "Indie Hacker",
    period: "Oct 2025 — Present",
    points: [
      "Building and shipping self-hosted web tools and automation workflows solo.",
      "Run the infrastructure end to end: Kubernetes clusters, Dockerized apps, CI.",
    ],
    stack: ["TypeScript", "Next.js", "Docker", "Kubernetes"],
  },
  {
    company: "TELUS International",
    role: "AI Support · Part-time",
    period: "May 2022 — May 2023",
    points: [
      "Reviewed and corrected AI model output against quality guidelines. (Ireland, remote)",
    ],
    stack: ["Data annotation", "QA"],
  },
  {
    company: "Swey",
    role: "Web Developer · Freelance",
    period: "Jan 2022 — May 2022",
    points: [
      "Built and shipped client web front-ends. (Johannesburg, South Africa)",
    ],
    stack: ["JavaScript", "React", "CSS"],
  },
]


const ARTICLES = [
  ...POSTS.map((post) => ({
    title: post.title,
    blurb: post.description,
    tag: post.tag,
    href: `/blog/${post.slug}`,
  })),
  {
    title: "Skype is gone. The need for international calling isn't.",
    blurb: "Why I started building KitaPhone from Malaysia.",
    tag: "LinkedIn",
    href: "https://www.linkedin.com/feed/update/urn:li:activity:7497914878913966082/",
    external: true,
  },
  {
    title: "Progress rarely looks dramatic",
    blurb: "What building BankConvert taught me about small weekly improvements.",
    tag: "LinkedIn",
    href: "https://www.linkedin.com/feed/update/urn:li:activity:7484179571895017472/",
    external: true,
  },
]
// --------------------------------------------------------------------------

const initials = PROFILE.name
  .split(" ")
  .map((w) => w[0])
  .join("")
  .slice(0, 2)

export default function Home() {
  return (
    <div className="relative min-h-full">
      <AppleDock />

      <main className="mx-auto w-full max-w-2xl px-5 pb-32 pt-16 sm:pt-24">
        {/* ---- hero ---------------------------------------------------- */}
        <section id="home" className="scroll-mt-24">
          {PROFILE.photo ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={PROFILE.photo}
              alt={PROFILE.name}
              className="h-24 w-24 rounded-full object-cover"
            />
          ) : (
            <div className="flex h-24 w-24 items-center justify-center rounded-full border border-border bg-muted font-mono text-2xl tracking-widest text-muted-foreground">
              {initials}
            </div>
          )}

          <h1 className="mt-6 text-4xl font-semibold tracking-tight sm:text-5xl">
            {PROFILE.name}
          </h1>
          <p className="mt-3 text-lg text-muted-foreground">{PROFILE.tagline}</p>
          <p className="mt-1 flex items-center gap-2 text-muted-foreground">
            {PROFILE.location}
            <FlagMy4x3 className="h-4 w-auto rounded-[2px]" />
          </p>

          <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2">
            <a
              aria-label="GitHub"
              className="text-muted-foreground hover:text-foreground"
              href={`https://github.com/${PROFILE.github}`}
              rel="noopener noreferrer"
              target="_blank"
            >
              <SimpleIconsGithub className="h-5 w-5" />
            </a>
            <a
              aria-label="LinkedIn"
              className="text-muted-foreground hover:text-foreground"
              href={PROFILE.linkedin}
              rel="noopener noreferrer"
              target="_blank"
            >
              <SimpleIconsLinkedin className="h-5 w-5" />
            </a>
            <a
              aria-label="X"
              className="text-muted-foreground hover:text-foreground"
              href={PROFILE.x}
              rel="noopener noreferrer"
              target="_blank"
            >
              <SimpleIconsX className="h-5 w-5" />
            </a>
          </div>

          <p className="mt-6 inline-flex items-center gap-2 rounded-full border border-border bg-muted px-3 py-1 text-sm text-muted-foreground">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-70" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
            </span>
            {PROFILE.stat}
          </p>
        </section>

        {/* ---- projects ------------------------------------------------ */}
        <Section id="projects" title="Projects">
          <p className="-mt-2 mb-6 text-sm text-muted-foreground">
            Things I build and ship on my own time.
          </p>
          <div className="divide-y divide-border border-y border-border">
            {PROJECTS.map((project) => (
              <a
                key={project.name}
                href={project.href}
                rel="noopener noreferrer"
                target="_blank"
                className="flex items-start justify-between gap-6 py-5 transition-colors hover:bg-muted/50"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-medium">{project.name}</h3>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/40 px-2 py-0.5 text-[10px] uppercase tracking-wider text-accent">
                      {project.status === "Live" && (
                        <span className="relative flex h-1.5 w-1.5">
                          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-70" />
                          <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500" />
                        </span>
                      )}
                      {project.status}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {project.description}
                  </p>
                </div>
                <span className="shrink-0 whitespace-nowrap pt-0.5 text-xs text-muted-foreground">
                  {project.metric}
                </span>
              </a>
            ))}
          </div>
        </Section>

        {/* ---- experience ---------------------------------------------- */}
        <Section id="experience" title="Experience">
          <div className="space-y-8">
            {EXPERIENCE.map((job) => (
              <div key={job.company}>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-medium">
                    {job.role} · {job.company}
                  </h3>
                  <span className="font-mono text-xs text-muted-foreground">
                    {job.period}
                  </span>
                </div>
                <ul className="mt-2 space-y-1 text-sm text-muted-foreground">
                  {job.points.map((point) => (
                    <li key={point} className="flex gap-2">
                      <span className="text-accent">—</span>
                      {point}
                    </li>
                  ))}
                </ul>
                <ul className="mt-3 flex flex-wrap gap-1.5">
                  {job.stack.map((tech) => (
                    <li
                      key={tech}
                      className="rounded-full border border-border px-2 py-0.5 text-[11px] text-muted-foreground"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Section>

        {/* ---- github activity ----------------------------------------- */}
        <Section id="activity" title="Activity">
          <div className="thin-scroll overflow-x-auto pb-2">
            <GithubCalendar
              username={PROFILE.github}
              theme="github"
              cellShape="rounded"
              showMonthLabels
              showStats
              showLegend
            />
          </div>
        </Section>

        {/* ---- articles ------------------------------------------------ */}
        <Section id="articles" title="Articles">
          <BlogsSection items={ARTICLES} />
        </Section>

        {/* ---- contact -------------------------------------------------- */}
        <Section id="contact" title="Let's work together">
          <p className="text-muted-foreground">
            Got something worth building? Mail is the fastest way to reach me.
          </p>
          <a
            href={`mailto:${PROFILE.email}`}
            className="mt-4 inline-flex items-center gap-1.5 text-sm text-accent hover:underline"
          >
            {PROFILE.email} <ArrowUpRight className="h-4 w-4" />
          </a>
          <p className="mt-12 text-xs text-muted-foreground">
            © {new Date().getFullYear()} {PROFILE.name}
          </p>
        </Section>
      </main>
    </div>
  )
}

function Section({
  id,
  title,
  children,
}: {
  id: string
  title: string
  children: React.ReactNode
}) {
  return (
    <section id={id} className="mt-16 scroll-mt-24">
      <h2 className="mb-4 text-xl font-semibold tracking-tight">{title}</h2>
      {children}
    </section>
  )
}
