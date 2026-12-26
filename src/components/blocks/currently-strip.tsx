import { benchSentence, type Currently } from '@/lib/currently'
import { formatPublishDate } from '@/lib/dates'

type CurrentlyStripProps = {
  currently: Currently
  className?: string
}

export function CurrentlyStrip({ currently, className = '' }: CurrentlyStripProps) {
  const { projects, status, updated } = currently

  return (
    <aside
      role="note"
      aria-label="Currently"
      className={`flex flex-wrap items-baseline gap-x-3 gap-y-1 border-l-2 border-accent-500 pl-4 text-sm text-(--color-text-muted) ${className}`.trim()}
    >
      <span className="font-mono text-xs uppercase tracking-widest text-(--color-text-faint)">
        Currently
      </span>
      <span>
        {status}. {benchSentence(projects)}
      </span>
      <span className="text-xs text-(--color-text-faint)">
        Updated <time dateTime={updated}>{formatPublishDate(updated)}</time>
      </span>
    </aside>
  )
}
