import type { ReactNode } from 'react'

type DiagramWrapperProps = {
  title?: string
  caption?: string
  className?: string
  children: ReactNode
}

export function DiagramWrapper({ title, caption, className = '', children }: DiagramWrapperProps) {
  return (
    <figure
      className={`my-6 overflow-hidden rounded-lg border border-(--color-border) md:-mx-12 lg:-mx-24 ${className}`.trim()}
    >
      {title && (
        <div className="border-b border-(--color-border) bg-(--color-bg-alt) px-4 py-2">
          <span className="font-mono text-xs text-(--color-text-muted)">{title}</span>
        </div>
      )}
      {/* On a phone the drawing keeps a readable size and scrolls; the caption stays in place. */}
      <div
        role="region"
        aria-label={title ?? 'Diagram'}
        // eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- keyboard users must be able to scroll it
        tabIndex={0}
        className="overflow-x-auto bg-(--color-bg-elevated) p-4 md:p-6 [&>svg]:mx-auto [&>svg]:min-w-[50rem] md:[&>svg]:min-w-0 lg:[&>svg]:max-w-none"
      >
        {children}
      </div>
      {caption && (
        <figcaption className="border-t border-(--color-border) px-4 py-3 text-center text-sm text-(--color-text-muted)">
          {caption}
        </figcaption>
      )}
    </figure>
  )
}
