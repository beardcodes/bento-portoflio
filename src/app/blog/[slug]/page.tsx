import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"

import { Markdown } from "@/components/markdown"
import { ARTICLES } from "@/content/articles"

export function generateStaticParams() {
  return ARTICLES.map((article) => ({ slug: article.slug }))
}

export async function generateMetadata(
  props: PageProps<"/blog/[slug]">
): Promise<Metadata> {
  const { slug } = await props.params
  const article = ARTICLES.find((a) => a.slug === slug)
  if (!article) return {}
  return {
    title: article.title,
    description: article.description,
    openGraph: {
      type: "article",
      url: `/blog/${article.slug}`,
      title: article.title,
      description: article.description,
      publishedTime: article.date,
    },
  }
}

export default async function ArticlePage(props: PageProps<"/blog/[slug]">) {
  const { slug } = await props.params
  const article = ARTICLES.find((a) => a.slug === slug)
  if (!article) notFound()

  return (
    <main className="mx-auto w-full max-w-2xl px-5 pb-32 pt-16 sm:pt-24">
      <Link
        className="text-sm text-muted-foreground hover:text-foreground"
        href="/#articles"
      >
        ← Back to writing
      </Link>

      <article className="mt-8">
        <p className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
          {article.tag} ·{" "}
          <time dateTime={article.date}>
            {new Date(article.date).toLocaleDateString("en-GB", {
              day: "numeric",
              month: "long",
              year: "numeric",
            })}
          </time>
        </p>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
          {article.title}
        </h1>
        <p className="mt-3 text-lg text-muted-foreground">
          {article.description}
        </p>

        <div className="mt-10">
          <Markdown body={article.body} />
        </div>
      </article>

      <aside className="mt-16 rounded-xl border border-border bg-muted/40 p-5">
        <p className="font-medium">Zakarya El Quaroui</p>
        <p className="mt-1 text-sm text-muted-foreground">
          I build stuff online — currently KitaPhone and BankConvert — and write
          about what works and what does not.
        </p>
        <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-sm">
          <Link
            className="text-muted-foreground hover:text-foreground"
            href="/#projects"
          >
            Projects
          </Link>
          <Link
            className="text-muted-foreground hover:text-foreground"
            href="/#experience"
          >
            About
          </Link>
          <Link
            className="text-muted-foreground hover:text-foreground"
            href="/#articles"
          >
            More writing
          </Link>
        </div>
      </aside>
    </main>
  )
}
