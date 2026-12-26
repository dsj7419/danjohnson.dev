import { siteConfig } from '@/config/site'
import { getAllArticles, getAllCaseStudies, getPage } from '@/lib/content'

// Search results cut titles at roughly 60 characters and descriptions at roughly 160. The layout
// adds " — Dan Johnson" to every title, so what a page contributes has to fit in the rest.
const TITLE_ROOM = 60 - ` — ${siteConfig.name}`.length
const DESCRIPTION_ROOM = 160

const pages = ['about', 'how-i-build', 'work-with-me', 'privacy'].flatMap((slug) => {
  const page = getPage(slug)
  if (!page) return []
  return { slug, title: page.frontmatter.title, description: page.frontmatter.description }
})

const published = [...getAllArticles(), ...getAllCaseStudies()].map(({ slug, frontmatter }) => ({
  slug,
  title: frontmatter.searchTitle ?? frontmatter.title,
  description: frontmatter.searchDescription ?? frontmatter.description,
}))

const snippets = [...published, ...pages]

describe('search result snippets', () => {
  it.each(snippets)('$slug fits without being cut off', ({ title, description }) => {
    expect(title.length).toBeLessThanOrEqual(TITLE_ROOM)
    expect(description.length).toBeLessThanOrEqual(DESCRIPTION_ROOM)
  })

  it('gives every page its own title', () => {
    expect(new Set(snippets.map((s) => s.title)).size).toBe(snippets.length)
  })
})
