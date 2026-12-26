// @vitest-environment node
import type { ReactElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'

import { getAllArticles, getAllCaseStudies } from '@/lib/content'

const NOT_FOUND = new Error('NEXT_HTTP_ERROR_FALLBACK;404')

const mockNotFound = vi.fn(() => {
  throw NOT_FOUND
})

const imageResponseCalls: unknown[][] = []

vi.mock('next/navigation', () => ({ notFound: mockNotFound }))

vi.mock('next/og', () => ({
  ImageResponse: class MockImageResponse {
    readonly args: unknown[]
    constructor(...args: unknown[]) {
      this.args = args
      imageResponseCalls.push(args)
    }
  },
}))

const routes = [
  {
    label: 'case study',
    load: () => import('@/app/work/[slug]/opengraph-image'),
    knownSlug: () => getAllCaseStudies()[0]?.slug,
  },
  {
    label: 'article',
    load: () => import('@/app/writing/[slug]/opengraph-image'),
    knownSlug: () => getAllArticles()[0]?.slug,
  },
] as const

describe.each(routes)('$label opengraph-image route', ({ load, knownSlug }) => {
  beforeEach(() => {
    imageResponseCalls.length = 0
  })

  it('refuses to render params that were not generated at build time', async () => {
    const route = await load()

    expect(route.dynamicParams).toBe(false)
  })

  it('returns 404 instead of a fallback image for an unknown slug', async () => {
    const route = await load()

    await expect(
      route.default({ params: Promise.resolve({ slug: 'not-a-real-slug' }) }),
    ).rejects.toBe(NOT_FOUND)
    expect(mockNotFound).toHaveBeenCalledTimes(1)
    expect(imageResponseCalls).toHaveLength(0)
  })

  it('renders an image for a slug that exists', async () => {
    const route = await load()
    const slug = knownSlug()
    if (!slug) throw new Error('corpus has no entries to test against')

    await route.default({ params: Promise.resolve({ slug }) })

    expect(mockNotFound).not.toHaveBeenCalled()
    expect(imageResponseCalls).toHaveLength(1)
  })

  it('generates a static param for every published entry', async () => {
    const route = await load()

    const params = route.generateStaticParams()
    const slug = knownSlug()

    expect(params.length).toBeGreaterThan(0)
    expect(params).toContainEqual({ slug })
  })
})

describe('the words on a share image', () => {
  beforeEach(() => {
    imageResponseCalls.length = 0
  })

  const drawn = () => {
    const [element, options] = imageResponseCalls[0] ?? []
    // The mock stores whatever the route passed; ImageResponse's first argument is a React element.
    return { html: renderToStaticMarkup(element as ReactElement), options }
  }

  it('sets a case study in the site typefaces, with its name apart from its thesis', async () => {
    const route = await import('@/app/work/[slug]/opengraph-image')
    await route.default({ params: Promise.resolve({ slug: 'accrulith' }) })

    const { html, options } = drawn()
    expect(html).toContain('>An Engine That Acknowledges Nothing It Has Not Committed<')
    expect(html).toContain('>Accrulith<')
    expect(html).toContain('>Signed release tags<')
    expect(options).toMatchObject({
      width: 1200,
      height: 630,
      fonts: [{ name: 'Serif' }, { name: 'Sans' }],
    })
  })

  it('names the site on the default image', async () => {
    const route = await import('@/app/opengraph-image')
    await route.default()

    expect(drawn().html).toContain('>Dan Johnson<')
  })
})
