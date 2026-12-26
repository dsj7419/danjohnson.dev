import { siteConfig } from '@/config/site'
import { getArticle, getCaseStudy } from '@/lib/content'
import { benchSentence } from '@/lib/currently'

const project = (name: string, active: boolean) => ({
  name,
  active,
  summary: `a tool called ${name}`,
  language: 'Go',
  href: `/work/${name.toLowerCase()}`,
})

describe('benchSentence', () => {
  it('separates what is being built from what came before', () => {
    expect(
      benchSentence([project('One', true), project('Two', false), project('Three', false)]),
    ).toBe(
      'Building One, a tool called One. Before it: Two, a tool called Two, and Three, a tool called Three.',
    )
  })

  it('says nothing about earlier work when there is none', () => {
    expect(benchSentence([project('One', true)])).toBe('Building One, a tool called One.')
  })
})

describe('siteConfig.currently', () => {
  it.each(siteConfig.currently.projects.map((p) => [p.name, p.href] as const))(
    '%s links to a published page',
    (_name, href) => {
      const slug = href.split('/').at(-1) ?? ''
      expect(href.startsWith('/work/') ? getCaseStudy(slug) : getArticle(slug)).toBeDefined()
    },
  )
})
