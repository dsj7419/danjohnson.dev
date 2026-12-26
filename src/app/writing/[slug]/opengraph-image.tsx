import { notFound } from 'next/navigation'

import { getAllArticles, getArticle } from '@/lib/content'
import { formatPublishDate } from '@/lib/dates'
import { renderShareImage, shareImageSize } from '@/lib/share-image'

// Uses the Node.js runtime (the Next.js default) rather than `edge`, because
// the content loader in @/lib/content uses Node's `fs` and `path` modules
// to read MDX files from disk. The edge runtime forbids Node built-ins.
// Functional impact at build time is zero: `generateStaticParams` plus
// `dynamicParams = false` (declared here as well as on the parent page, so an
// unknown slug is a 404 rather than an on-demand render) means every PNG is
// generated once at build time and served as a static asset from the CDN
// regardless of runtime choice.
export const alt = 'Article by Dan Johnson'
export const size = shareImageSize
export const contentType = 'image/png'
export const dynamicParams = false

export function generateStaticParams() {
  return getAllArticles().map((entry) => ({ slug: entry.slug }))
}

type ImageProps = {
  params: Promise<{ slug: string }>
}

export default async function OgImage({ params }: ImageProps) {
  const { slug } = await params
  const entry = getArticle(slug)

  if (!entry) notFound()

  const { title, description, searchDescription, category, date } = entry.frontmatter

  return renderShareImage({
    eyebrow: category.replace(/-/g, ' ').toUpperCase(),
    title,
    description: searchDescription ?? description,
    note: `${formatPublishDate(date)} · ${entry.readingTime} min read · danjohnson.dev`,
  })
}
