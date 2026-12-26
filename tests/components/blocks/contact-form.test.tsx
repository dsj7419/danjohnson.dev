import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'

import { ContactForm } from '@/components/blocks/contact-form'

vi.mock('next/link', () => ({
  default: ({ children, href, ...props }: { children: React.ReactNode; href: string }) => (
    <a href={href} {...props}>
      {children}
    </a>
  ),
}))

describe('ContactForm', () => {
  it('tells the submitter where the message goes and links to the privacy page', () => {
    render(<ContactForm />)
    expect(screen.getByText(/goes straight to my inbox/i)).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /how i handle what you send/i })).toHaveAttribute(
      'href',
      '/privacy',
    )
  })

  it('renders all form fields', () => {
    render(<ContactForm />)
    expect(screen.getByLabelText(/name/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/email/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/company/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/tell me about your project/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/how did you find me/i)).toBeInTheDocument()
  })

  it('renders submit button', () => {
    render(<ContactForm />)
    expect(screen.getByRole('button', { name: /send message/i })).toBeInTheDocument()
  })

  it('has required attributes on required fields', () => {
    render(<ContactForm />)
    expect(screen.getByLabelText(/^name/i)).toBeRequired()
    expect(screen.getByLabelText(/email/i)).toBeRequired()
    expect(screen.getByLabelText(/tell me about your project/i)).toBeRequired()
  })

  it('does not require optional fields', () => {
    render(<ContactForm />)
    expect(screen.getByLabelText(/company/i)).not.toBeRequired()
    expect(screen.getByLabelText(/how did you find me/i)).not.toBeRequired()
  })

  it('renders honeypot field as hidden', () => {
    const { container } = render(<ContactForm />)
    const honeypot = container.querySelector('#website')
    expect(honeypot).toBeInTheDocument()
    expect(honeypot?.closest('[aria-hidden="true"]')).toBeInTheDocument()
  })

  it('renders with id="contact" for anchor linking', () => {
    const { container } = render(<ContactForm />)
    expect(container.querySelector('#contact')).toBeInTheDocument()
  })

  it('renders heading text', () => {
    render(<ContactForm />)
    expect(screen.getByText('Get in touch')).toBeInTheDocument()
  })

  it('forwards className prop', () => {
    const { container } = render(<ContactForm className="mt-8" />)
    expect(container.querySelector('#contact')?.className).toContain('mt-8')
  })

  it('says what happens next once the message is sent', async () => {
    const user = userEvent.setup()
    vi.stubGlobal(
      'fetch',
      vi.fn(() => Promise.resolve(Response.json({ success: true }))),
    )
    render(<ContactForm />)
    await user.type(screen.getByLabelText(/^name/i), 'Ada')
    await user.type(screen.getByLabelText(/email/i), 'ada@example.com')
    await user.type(screen.getByLabelText(/tell me about your project/i), 'A booking system.')
    await user.click(screen.getByRole('button', { name: /send message/i }))

    const status = await screen.findByRole('status')
    expect(status).toHaveTextContent('Thanks, Ada. I will reply within two business days.')
    expect(status).toHaveTextContent(/confirmation email/)
    vi.unstubAllGlobals()
  })
})
