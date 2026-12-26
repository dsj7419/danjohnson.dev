import { siteConfig } from '@/config/site'
import { getAllArticles, getPage } from '@/lib/content'

describe('siteConfig.openSource', () => {
  it.each(siteConfig.openSource.map((p) => [p.name, p] as const))(
    '%s links to a public repository and to a page that exists',
    (_name, project) => {
      expect(project.source).toMatch(/^https:\/\/github\.com\/dsj7419\/[\w.-]+$/)

      const published = getAllArticles()
        .filter((article) => !article.frontmatter.draft)
        .map((article) => `/writing/${article.slug}`)
      const { href } = project.writeUp
      const exists = published.includes(href) || getPage(href.slice(1)) !== undefined
      expect(exists).toBe(true)
    },
  )
})
