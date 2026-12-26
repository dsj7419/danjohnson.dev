import type { MetadataRoute } from 'next'

import { siteConfig } from '@/config/site'
import { getAllArticles, getAllCaseStudies } from '@/lib/content'

const newest = (dates: (string | Date | undefined)[]) =>
  dates
    .filter((date) => typeof date === 'string')
    .sort()
    .at(-1)

export default function sitemap(): MetadataRoute.Sitemap {
  const caseStudies = getAllCaseStudies().map((entry) => ({
    url: `${siteConfig.url}/work/${entry.slug}`,
    lastModified: entry.frontmatter.updatedAt ?? entry.frontmatter.date,
    changeFrequency: 'yearly' as const,
    priority: 0.8,
  }))

  const articles = getAllArticles().map((entry) => ({
    url: `${siteConfig.url}/writing/${entry.slug}`,
    lastModified: entry.frontmatter.updatedAt ?? entry.frontmatter.date,
    changeFrequency: 'monthly' as const,
    priority: 0.6,
  }))

  const workUpdated = newest(caseStudies.map((entry) => entry.lastModified))
  const writingUpdated = newest(articles.map((entry) => entry.lastModified))
  const homeUpdated = newest([workUpdated, writingUpdated, siteConfig.currently.updated])

  // Pages without a recorded date carry none: a wrong lastmod teaches crawlers to ignore them all.
  const staticPages = [
    {
      url: siteConfig.url,
      lastModified: homeUpdated,
      changeFrequency: 'monthly' as const,
      priority: 1.0,
    },
    {
      url: `${siteConfig.url}/work`,
      lastModified: workUpdated,
      changeFrequency: 'monthly' as const,
      priority: 0.9,
    },
    {
      url: `${siteConfig.url}/writing`,
      lastModified: writingUpdated,
      changeFrequency: 'weekly' as const,
      priority: 0.7,
    },
    { url: `${siteConfig.url}/about`, changeFrequency: 'yearly' as const, priority: 0.5 },
    { url: `${siteConfig.url}/how-i-build`, changeFrequency: 'yearly' as const, priority: 0.5 },
    {
      url: `${siteConfig.url}/work-with-me`,
      changeFrequency: 'yearly' as const,
      priority: 0.6,
    },
    { url: `${siteConfig.url}/privacy`, changeFrequency: 'yearly' as const, priority: 0.3 },
  ]

  return [...staticPages, ...caseStudies, ...articles]
}
