import { TableOfContents } from '@/components/blocks/table-of-contents'
import type { TocEntry } from '@/types/content'

type MarginContentsProps = {
  entries: TocEntry[]
  className?: string
}

/**
 * The contents list, moved into the left margin once the screen has one (xl) and kept in view while
 * reading. The parent must be `relative`. The gap leaves room for figures, which break out of the
 * column by 6rem.
 */
export function MarginContents({ entries, className = '' }: MarginContentsProps) {
  if (entries.length === 0) return null

  return (
    <div
      className={`xl:absolute xl:inset-y-0 xl:right-full xl:mr-28 xl:mb-0 xl:w-44 ${className}`.trim()}
    >
      <TableOfContents
        entries={entries}
        className="py-0 xl:sticky xl:top-24 xl:max-h-[calc(100vh-8rem)] xl:overflow-y-auto"
      />
    </div>
  )
}
