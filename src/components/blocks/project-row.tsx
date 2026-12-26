import Link from 'next/link'

import { Heading } from '@/components/primitives/heading'
import { splitProjectTitle } from '@/lib/project-title'

type ProjectRowProps = {
  /** "Name — What it is about"; the two halves are set side by side. */
  title: string
  description: string
  slug: string
  tags: string[]
  role: string
  client?: string | undefined
  level?: 2 | 3
  className?: string
}

export function ProjectRow({
  title,
  description,
  slug,
  tags,
  role,
  client,
  level = 2,
  className = '',
}: ProjectRowProps) {
  const { name, thesis } = splitProjectTitle(title)

  return (
    <article
      className={`relative grid gap-x-10 gap-y-4 border-t border-(--color-border) py-8 md:grid-cols-[12rem_minmax(0,1fr)] ${className}`.trim()}
    >
      <div className="space-y-1 text-sm text-(--color-text-muted)">
        {thesis !== undefined && (
          <p
            aria-hidden="true"
            className="font-heading text-lg leading-snug font-semibold text-(--color-text)"
          >
            {name}
          </p>
        )}
        <p>{client !== undefined ? 'Client work' : 'My own project'}</p>
        <p className="text-xs leading-relaxed text-(--color-text-faint)">{role}</p>
      </div>
      <div className="max-w-(--width-reading) space-y-3">
        <Heading level={3} as={`h${level}`} className="font-heading leading-snug text-balance">
          <Link
            href={`/work/${slug}`}
            className="transition-colors after:absolute after:inset-0 hover:text-accent-500"
            style={{ transitionDuration: 'var(--duration-fast)' }}
          >
            {thesis === undefined ? (
              title
            ) : (
              <>
                <span className="sr-only">{name}: </span>
                {thesis}
              </>
            )}
          </Link>
        </Heading>
        <p className="leading-relaxed text-(--color-text-muted)">{description}</p>
        <ul className="flex flex-wrap gap-x-4 gap-y-1 font-mono text-xs text-(--color-text-faint)">
          {tags.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>
      </div>
    </article>
  )
}
