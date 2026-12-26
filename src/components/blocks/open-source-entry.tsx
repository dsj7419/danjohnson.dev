import Link from 'next/link'

import { Heading } from '@/components/primitives/heading'

type OpenSourceEntryProps = {
  name: string
  language: string
  description: string
  source: string
  writeUp: { label: string; href: string }
  className?: string
}

const linkStyles =
  'text-(--color-text) underline underline-offset-4 transition-colors hover:text-accent-500'

export function OpenSourceEntry({
  name,
  language,
  description,
  source,
  writeUp,
  className = '',
}: OpenSourceEntryProps) {
  return (
    <article
      className={`flex flex-col gap-3 border-t border-(--color-border) pt-5 ${className}`.trim()}
    >
      <p className="font-mono text-xs text-(--color-text-muted)">{language}</p>
      <Heading level={3} className="font-heading text-xl">
        {name}
      </Heading>
      <p className="text-sm leading-relaxed text-(--color-text-muted)">{description}</p>
      <div className="flex flex-wrap gap-x-5 gap-y-2 pt-1 text-sm">
        <a
          href={source}
          target="_blank"
          rel="noopener noreferrer"
          className={linkStyles}
          style={{ transitionDuration: 'var(--duration-fast)' }}
        >
          Source<span className="sr-only"> code for {name}</span>
        </a>
        <Link
          href={writeUp.href}
          className={linkStyles}
          style={{ transitionDuration: 'var(--duration-fast)' }}
        >
          {writeUp.label}
        </Link>
      </div>
    </article>
  )
}
