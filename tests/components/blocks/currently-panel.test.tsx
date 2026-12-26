import { render, screen, within } from '@testing-library/react'

import { CurrentlyPanel } from '@/components/blocks/currently-panel'

vi.mock('next/link', () => ({
  default: ({ children, href, ...props }: { children: React.ReactNode; href: string }) => (
    <a href={href} {...props}>
      {children}
    </a>
  ),
}))

const currently = {
  projects: [
    {
      name: 'Loadline',
      active: true,
      summary: 'a local dashboard',
      language: 'Go',
      href: '/writing/a',
    },
    {
      name: 'ForgeGate',
      active: false,
      summary: 'a ticket process',
      language: 'TypeScript',
      href: '/writing/b',
    },
  ],
  status: 'Taking a limited number of new engagements',
  updated: '2026-12-26',
}

describe('CurrentlyPanel', () => {
  it('is a labelled region that opens with availability and its date', () => {
    render(<CurrentlyPanel currently={currently} />)
    const panel = screen.getByRole('complementary', { name: 'Currently' })
    expect(
      within(panel).getByText('Taking a limited number of new engagements.'),
    ).toBeInTheDocument()
    expect(within(panel).getByText('December 26, 2026')).toHaveAttribute('dateTime', '2026-12-26')
  })

  it('links each project and says which one is in progress', () => {
    render(<CurrentlyPanel currently={currently} />)
    const [now, earlier] = screen.getAllByRole('listitem')
    expect(now).toHaveTextContent('Now')
    expect(now).toHaveTextContent('A local dashboard')
    expect(earlier).toHaveTextContent('Earlier')
    expect(screen.getByRole('link', { name: 'ForgeGate' })).toHaveAttribute('href', '/writing/b')
  })
})
