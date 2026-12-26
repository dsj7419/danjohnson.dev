import { notFound } from 'next/navigation'

import { getAllCaseStudies, getCaseStudy } from '@/lib/content'
import { splitProjectTitle } from '@/lib/project-title'
import { renderShareImage, shareImageSize } from '@/lib/share-image'

// Uses the Node.js runtime (the Next.js default) rather than `edge`, because
// the content loader in @/lib/content uses Node's `fs` and `path` modules
// to read MDX files from disk. The edge runtime forbids Node built-ins.
// Functional impact at build time is zero: `generateStaticParams` plus
// `dynamicParams = false` (declared here as well as on the parent page, so an
// unknown slug is a 404 rather than an on-demand render) means every PNG is
// generated once at build time and served as a static asset from the CDN
// regardless of runtime choice.
export const alt = 'Case Study by Dan Johnson'
export const size = shareImageSize
export const contentType = 'image/png'
export const dynamicParams = false

export function generateStaticParams() {
  return getAllCaseStudies().map((entry) => ({ slug: entry.slug }))
}

type ImageProps = {
  params: Promise<{ slug: string }>
}

export default async function OgImage({ params }: ImageProps) {
  const { slug } = await params
  const entry = getCaseStudy(slug)

  if (!entry) notFound()

  const { title, description, metrics } = entry.frontmatter
  const { name, thesis } = splitProjectTitle(title)

  return renderShareImage({
    eyebrow: thesis === undefined ? 'Case study' : name,
    title: thesis ?? name,
    // Sites print the description under the image, so the numbers get the room when there are any.
    description: metrics && metrics.length > 0 ? undefined : description,
    metrics: metrics?.slice(0, 4),
    note: 'Case study · danjohnson.dev',
  })
}
