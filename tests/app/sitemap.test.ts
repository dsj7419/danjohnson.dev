import sitemap from '@/app/sitemap'
import { siteConfig } from '@/config/site'
import { getAllArticles, getAllCaseStudies } from '@/lib/content'

const lastModified = (path: string) =>
  sitemap().find((entry) => entry.url === `${siteConfig.url}${path}`)?.lastModified

const newest = (dates: string[]) => [...dates].sort().at(-1)

describe('sitemap', () => {
  const articleDates = getAllArticles().map((e) => e.frontmatter.updatedAt ?? e.frontmatter.date)
  const workDates = getAllCaseStudies().map((e) => e.frontmatter.updatedAt ?? e.frontmatter.date)

  it('dates each index page by the newest thing it lists', () => {
    expect(lastModified('/writing')).toBe(newest(articleDates))
    expect(lastModified('/work')).toBe(newest(workDates))
  })

  it('dates the home page by whatever changed last on it', () => {
    expect(lastModified('')).toBe(
      newest([...articleDates, ...workDates, siteConfig.currently.updated]),
    )
  })

  it('leaves out a date it cannot know', () => {
    expect(lastModified('/privacy')).toBeUndefined()
  })
})
