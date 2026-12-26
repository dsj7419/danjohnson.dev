import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import type { ComponentType } from 'react'

import { ContactCta } from '@/components/blocks/contact-cta'
import { MarginContents } from '@/components/blocks/margin-contents'
import { Container } from '@/components/primitives/container'
import { Divider } from '@/components/primitives/divider'
import { Eyebrow } from '@/components/primitives/eyebrow'
import { Heading } from '@/components/primitives/heading'
import { Section } from '@/components/primitives/section'
import { Stack } from '@/components/primitives/stack'
import { Text } from '@/components/primitives/text'
import { getAllArticles, getArticle } from '@/lib/content'
import { formatPublishDate } from '@/lib/dates'
import { buildContentMetadata } from '@/lib/metadata'
import { articleJsonLd, breadcrumbJsonLd } from '@/lib/structured-data'

type PageProps = {
  params: Promise<{ slug: string }>
}

type MdxModule = { default: ComponentType }

export function generateStaticParams() {
  return getAllArticles().map((entry) => ({ slug: entry.slug }))
}

export const dynamicParams = false

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const entry = getArticle(slug)
  if (!entry) return {}

  return buildContentMetadata({
    title: entry.frontmatter.title,
    description: entry.frontmatter.description,
    searchTitle: entry.frontmatter.searchTitle,
    searchDescription: entry.frontmatter.searchDescription,
    path: `/writing/${slug}`,
    publishedTime: entry.frontmatter.date,
    modifiedTime: entry.frontmatter.updatedAt,
    ogImage: entry.frontmatter.ogImage,
    tags: entry.frontmatter.tags,
  })
}

export default async function ArticlePage({ params }: PageProps) {
  const { slug } = await params
  const entry = getArticle(slug)
  if (!entry) notFound()

  // A template-literal import cannot be matched to the '*.mdx' module declaration, so the
  // module shape is asserted here; the slug was validated against the content index above.
  const { default: Content } = (await import(`@/content/writing/${slug}.mdx`)) as MdxModule

  const formattedDate = formatPublishDate(entry.frontmatter.date)

  const { updatedAt } = entry.frontmatter
  const updatedOn =
    updatedAt !== undefined && updatedAt !== entry.frontmatter.date ? updatedAt : undefined

  return (
    <article>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            articleJsonLd({
              title: entry.frontmatter.title,
              description: entry.frontmatter.description,
              date: entry.frontmatter.date,
              url: `/writing/${slug}`,
              updatedAt: entry.frontmatter.updatedAt,
            }),
            breadcrumbJsonLd([
              { name: 'Writing', path: '/writing' },
              { name: entry.frontmatter.title, path: `/writing/${slug}` },
            ]),
          ]),
        }}
      />
      <Section className="pb-0!">
        <Container width="reading">
          <Stack gap={4}>
            <Eyebrow>{entry.frontmatter.category.replace(/-/g, ' ')}</Eyebrow>
            <Heading level={1}>{entry.frontmatter.title}</Heading>
            <Text variant="lead">{entry.frontmatter.description}</Text>
            <Text variant="small">
              <time dateTime={entry.frontmatter.date}>{formattedDate}</time> &middot;{' '}
              {entry.readingTime} min read
              {updatedOn !== undefined && (
                <>
                  {' '}
                  &middot; Updated <time dateTime={updatedOn}>{formatPublishDate(updatedOn)}</time>
                </>
              )}
            </Text>
          </Stack>
        </Container>
      </Section>

      <Section className="pt-10!">
        <Container width="reading">
          <div className="relative">
            <MarginContents entries={entry.toc} className="mb-8" />
            <Stack gap={8}>
              <Content />
              <ContactCta className="mt-6" />
            </Stack>
          </div>
        </Container>
      </Section>

      <Section>
        <Container width="reading">
          <Divider />
          <div className="pt-8 text-center">
            <Link
              href="/writing"
              className="text-sm text-(--color-text-muted) transition-colors hover:text-accent-500"
              style={{ transitionDuration: 'var(--duration-fast)' }}
            >
              &larr; More writing
            </Link>
          </div>
        </Container>
      </Section>
    </article>
  )
}
