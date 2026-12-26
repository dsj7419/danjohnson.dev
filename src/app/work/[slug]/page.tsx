import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import type { ComponentType } from 'react'

import { CaseStudyMeta } from '@/components/blocks/case-study-meta'
import { CaseStudyNav } from '@/components/blocks/case-study-nav'
import { ContactCta } from '@/components/blocks/contact-cta'
import { MarginContents } from '@/components/blocks/margin-contents'
import { MetricStrip } from '@/components/blocks/metric-strip'
import { StackList } from '@/components/blocks/stack-list'
import { Container } from '@/components/primitives/container'
import { Heading } from '@/components/primitives/heading'
import { Section } from '@/components/primitives/section'
import { Stack } from '@/components/primitives/stack'
import { Text } from '@/components/primitives/text'
import { getAllCaseStudies, getCaseStudy } from '@/lib/content'
import { buildContentMetadata } from '@/lib/metadata'
import { articleJsonLd, breadcrumbJsonLd } from '@/lib/structured-data'

type PageProps = {
  params: Promise<{ slug: string }>
}

type MdxModule = { default: ComponentType }

export function generateStaticParams() {
  return getAllCaseStudies().map((entry) => ({ slug: entry.slug }))
}

export const dynamicParams = false

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const entry = getCaseStudy(slug)
  if (!entry) return {}

  return buildContentMetadata({
    title: entry.frontmatter.title,
    description: entry.frontmatter.description,
    searchTitle: entry.frontmatter.searchTitle,
    searchDescription: entry.frontmatter.searchDescription,
    path: `/work/${slug}`,
    publishedTime: entry.frontmatter.date,
    modifiedTime: entry.frontmatter.updatedAt,
    ogImage: entry.frontmatter.ogImage,
    tags: entry.frontmatter.tags,
  })
}

export default async function CaseStudyPage({ params }: PageProps) {
  const { slug } = await params
  const entry = getCaseStudy(slug)
  if (!entry) notFound()

  const allCaseStudies = getAllCaseStudies()
  const currentIndex = allCaseStudies.findIndex((e) => e.slug === slug)
  const previousEntry = allCaseStudies[currentIndex - 1]
  const nextEntry = allCaseStudies[currentIndex + 1]
  const previous = previousEntry && {
    slug: previousEntry.slug,
    title: previousEntry.frontmatter.title,
  }
  const next = nextEntry && { slug: nextEntry.slug, title: nextEntry.frontmatter.title }

  // A template-literal import cannot be matched to the '*.mdx' module declaration, so the
  // module shape is asserted here; the slug was validated against the content index above.
  const { default: Content } = (await import(`@/content/case-studies/${slug}.mdx`)) as MdxModule
  const { frontmatter } = entry

  return (
    <article>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            articleJsonLd({
              title: frontmatter.title,
              description: frontmatter.description,
              date: frontmatter.date,
              url: `/work/${slug}`,
              updatedAt: frontmatter.updatedAt,
            }),
            breadcrumbJsonLd([
              { name: 'Work', path: '/work' },
              { name: frontmatter.title, path: `/work/${slug}` },
            ]),
          ]),
        }}
      />
      <Section background="alt">
        <Container>
          <Stack gap={6}>
            <Stack gap={4}>
              <Heading level={1}>{frontmatter.title}</Heading>
              {frontmatter.subtitle && <Text variant="lead">{frontmatter.subtitle}</Text>}
            </Stack>

            <CaseStudyMeta
              role={frontmatter.role}
              date={frontmatter.date}
              updatedAt={frontmatter.updatedAt}
              client={frontmatter.client}
              clientUrl={frontmatter.clientUrl}
              organization={frontmatter.organization}
              duration={frontmatter.duration}
              teamSize={frontmatter.teamSize}
            />

            <div className="flex flex-wrap gap-2">
              {frontmatter.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-(--color-bg) px-2.5 py-0.5 font-mono text-xs text-(--color-text-faint)"
                >
                  {tag}
                </span>
              ))}
            </div>

            {frontmatter.metrics && frontmatter.metrics.length > 0 && (
              <MetricStrip items={frontmatter.metrics} />
            )}
          </Stack>
        </Container>
      </Section>

      <Section>
        <Container width="reading">
          <div className="relative">
            <MarginContents
              entries={entry.toc.filter((heading) => heading.depth === 2)}
              className="hidden xl:block"
            />
            <Stack gap={6}>
              <Text variant="small">{entry.readingTime} min read</Text>
              <Content />
              <ContactCta className="mt-6" />
            </Stack>
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <Stack gap={8}>
            <StackList items={frontmatter.stack} />
            <CaseStudyNav previous={previous} next={next} />
          </Stack>
        </Container>
      </Section>
    </article>
  )
}
