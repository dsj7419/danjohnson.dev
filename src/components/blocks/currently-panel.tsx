import Link from 'next/link'

import type { Currently } from '@/lib/currently'
import { formatPublishDate } from '@/lib/dates'

type CurrentlyPanelProps = {
  currently: Currently
  className?: string
}

const sentenceCase = (text: string) => text.charAt(0).toUpperCase() + text.slice(1)

export function CurrentlyPanel({ currently, className = '' }: CurrentlyPanelProps) {
  const { projects, status, updated } = currently

  return (
    <aside
      aria-labelledby="currently-heading"
      className={`border-t border-(--color-text) text-sm text-(--color-text-muted) ${className}`.trim()}
    >
      <div className="flex items-baseline justify-between gap-4 pt-3">
        <h2
          id="currently-heading"
          className="font-mono text-xs uppercase tracking-widest text-(--color-text-muted)"
        >
          Currently
        </h2>
        <time dateTime={updated} className="text-xs text-(--color-text-faint)">
          {formatPublishDate(updated)}
        </time>
      </div>
      <ul className="pt-3">
        {projects.map((project) => (
          <li key={project.name} className="relative border-t border-(--color-border) py-3">
            <div className="flex items-baseline justify-between gap-4">
              <Link
                href={project.href}
                className="font-heading text-base font-semibold text-(--color-text) transition-colors after:absolute after:inset-0 hover:text-accent-500"
                style={{ transitionDuration: 'var(--duration-fast)' }}
              >
                {project.name}
              </Link>
              <span className="font-mono text-xs text-(--color-text-faint)">
                {project.active ? 'Now' : 'Earlier'} · {project.language}
              </span>
            </div>
            <p>{sentenceCase(project.summary)}</p>
          </li>
        ))}
      </ul>
      <p className="border-t border-(--color-border) pt-3">{status}.</p>
    </aside>
  )
}
