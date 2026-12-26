import { render, screen } from '@testing-library/react'

import { ProjectRow } from '@/components/blocks/project-row'

vi.mock('next/link', () => ({
  default: ({ children, href, ...props }: { children: React.ReactNode; href: string }) => (
    <a href={href} {...props}>
      {children}
    </a>
  ),
}))

describe('ProjectRow', () => {
  const props = {
    title: 'Austin Eischeid — Authority Platform',
    description: 'A designer portfolio built as a technical collaboration.',
    slug: 'austin-eischeid',
    tags: ['architecture', 'performance'],
    role: 'Lead Engineer',
  }

  it('sets the project name beside what the case study is about', () => {
    render(<ProjectRow {...props} />)
    expect(screen.getByText('Austin Eischeid')).toBeInTheDocument()
    expect(screen.getByText('Authority Platform')).toBeInTheDocument()
  })

  it('links the whole title to the case study, under the heading level of the page', () => {
    render(<ProjectRow {...props} level={3} />)
    expect(
      screen.getByRole('heading', { level: 3, name: 'Austin Eischeid: Authority Platform' }),
    ).toBeInTheDocument()
    expect(screen.getByRole('link')).toHaveAttribute('href', '/work/austin-eischeid')
  })

  it('keeps a title that has no dash whole', () => {
    render(<ProjectRow {...props} title="A Plain Title" />)
    expect(screen.getByRole('heading', { level: 2, name: 'A Plain Title' })).toBeInTheDocument()
  })

  it('renders the description, the role and every tag', () => {
    render(<ProjectRow {...props} />)
    expect(screen.getByText(/designer portfolio/)).toBeInTheDocument()
    expect(screen.getByText('Lead Engineer')).toBeInTheDocument()
    expect(screen.getByText('architecture')).toBeInTheDocument()
    expect(screen.getByText('performance')).toBeInTheDocument()
  })

  it('says whether the work was for a client or is my own', () => {
    const { rerender } = render(<ProjectRow {...props} client="Austin Eischeid" />)
    expect(screen.getByText('Client work')).toBeInTheDocument()
    rerender(<ProjectRow {...props} />)
    expect(screen.getByText('My own project')).toBeInTheDocument()
  })
})
