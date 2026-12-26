import { siteConfig } from '@/config/site'

const PERSON_ID = `${siteConfig.url}/#person`
const PROFILE_URL = `${siteConfig.url}/about`

export function websiteJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${siteConfig.url}/#website`,
    name: siteConfig.name,
    url: siteConfig.url,
    description: siteConfig.description,
    publisher: { '@id': PERSON_ID },
  }
}

export function personJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': PERSON_ID,
    name: siteConfig.name,
    url: siteConfig.url,
    jobTitle: 'Product Engineer & Systems Architect',
    description: siteConfig.description,
    knowsAbout: siteConfig.capabilities.map((capability) => capability.title),
    sameAs: [siteConfig.social.github],
  }
}

export function profilePageJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    url: PROFILE_URL,
    mainEntity: personJsonLd(),
  }
}

export function breadcrumbJsonLd(trail: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: trail.map(({ name, path }, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name,
      item: `${siteConfig.url}${path}`,
    })),
  }
}

export function articleJsonLd(input: {
  title: string
  description: string
  date: string
  url: string
  updatedAt?: string | undefined
}) {
  const url = `${siteConfig.url}${input.url}`
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: input.title,
    description: input.description,
    image: `${url}/opengraph-image`,
    datePublished: input.date,
    ...(input.updatedAt !== undefined && { dateModified: input.updatedAt }),
    url,
    mainEntityOfPage: url,
    author: {
      '@type': 'Person',
      '@id': PERSON_ID,
      name: siteConfig.name,
      url: PROFILE_URL,
    },
  }
}
