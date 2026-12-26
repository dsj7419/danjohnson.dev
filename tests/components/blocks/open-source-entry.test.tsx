import { render, screen } from '@testing-library/react'

import { OpenSourceEntry } from '@/components/blocks/open-source-entry'

vi.mock('next/link', () => ({
  default: ({ children, href, ...props }: { children: React.ReactNode; href: string }) => (
    <a href={href} {...props}>
      {children}
    </a>
  ),
}))

describe('OpenSourceEntry', () => {
  const props = {
    name: 'Loadline',
    language: 'Go',
    description: 'A local dashboard for coding sessions.',
    source: 'https://github.com/dsj7419/loadline',
    writeUp: { label: 'How it keeps prompts out', href: '/writing/a-dashboard' },
  }

  it('names the project in a heading, under the section heading', () => {
    render(<OpenSourceEntry {...props} />)
    expect(screen.getByRole('heading', { level: 3, name: 'Loadline' })).toBeInTheDocument()
  })

  it('shows the language and the description', () => {
    render(<OpenSourceEntry {...props} />)
    expect(screen.getByText('Go')).toBeInTheDocument()
    expect(screen.getByText(/local dashboard/)).toBeInTheDocument()
  })

  it('links to the source with a name that stands alone, in a safe new tab', () => {
    render(<OpenSourceEntry {...props} />)
    const link = screen.getByRole('link', { name: 'Source code for Loadline' })
    expect(link).toHaveAttribute('href', 'https://github.com/dsj7419/loadline')
    expect(link).toHaveAttribute('target', '_blank')
    expect(link).toHaveAttribute('rel', 'noopener noreferrer')
  })

  it('links to the write-up on this site', () => {
    render(<OpenSourceEntry {...props} />)
    const link = screen.getByRole('link', { name: 'How it keeps prompts out' })
    expect(link).toHaveAttribute('href', '/writing/a-dashboard')
    expect(link).not.toHaveAttribute('target')
  })
})
