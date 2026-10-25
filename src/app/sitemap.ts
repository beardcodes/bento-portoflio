import type { MetadataRoute } from "next"

export const dynamic = "force-static"

import { ARTICLES } from "@/content/articles"

const SITE = "https://zakaryaelq.com"

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE },
    ...ARTICLES.map((a) => ({
      url: `${SITE}/blog/${a.slug}`,
      lastModified: a.date,
    })),
  ]
}
