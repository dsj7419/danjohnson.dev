export const siteConfig = {
  name: 'Dan Johnson',
  title: 'Dan Johnson — Product Engineer & Systems Architect',
  description:
    'I design and build complex, high-reliability software systems, AI-enabled products, and performance-critical applications.',
  url: process.env['NEXT_PUBLIC_SITE_URL'] ?? 'https://danjohnson.dev',
  email: 'hello@danjohnson.dev',
  social: {
    github: 'https://github.com/dsj7419',
    source: 'https://github.com/dsj7419/danjohnson.dev',
  },
  // Current state, shown as a panel on the homepage and as one line elsewhere. Edit when things change;
  // `updated` makes staleness visible to the owner before it is visible to visitors.
  currently: {
    projects: [
      {
        name: 'Loadline',
        active: true,
        summary: 'an open-source dashboard for Claude Code sessions',
        language: 'Go',
        href: '/writing/a-dashboard-that-cannot-read-your-work',
      },
      {
        name: 'Accrulith',
        active: false,
        summary: 'a deterministic game engine',
        language: 'Go',
        href: '/work/accrulith',
      },
      {
        name: 'ForgeGate',
        active: false,
        summary: 'a governed ticket process for AI-written code',
        language: 'TypeScript',
        href: '/writing/how-i-let-an-ai-write-code-i-will-ship',
      },
    ],
    status: 'Taking a limited number of new engagements',
    updated: '2026-12-26',
  },
  nav: [
    { label: 'Work', href: '/work' },
    { label: 'How I Build', href: '/how-i-build' },
    { label: 'Writing', href: '/writing' },
    { label: 'About', href: '/about' },
  ],
  // The one primary action, rendered as a button in the header on every page and every width.
  cta: { label: 'Work With Me', href: '/work-with-me' },
  // Public code worth a visitor's time, listed on /work. Each entry needs a page here that says why
  // it is built the way it is.
  openSource: [
    {
      name: 'Loadline',
      language: 'Go',
      description:
        'A local dashboard that shows every Claude Code session on a computer in one window: state, context, cost and limits. It is built to keep no record of prompts, responses or code.',
      source: 'https://github.com/dsj7419/loadline',
      writeUp: {
        label: 'How it keeps your work out',
        href: '/writing/a-dashboard-that-cannot-read-your-work',
      },
    },
    {
      name: 'ForgeGate',
      language: 'TypeScript',
      description:
        'A governed process for AI-written code: one scoped ticket at a time, checked by a program, reviewed against evidence, and stopped for a human before any commit.',
      source: 'https://github.com/dsj7419/forge-gate',
      writeUp: {
        label: 'How it earns trust',
        href: '/writing/how-i-let-an-ai-write-code-i-will-ship',
      },
    },
    {
      name: 'This site',
      language: 'TypeScript',
      description:
        'Next.js and MDX, with the type, test, contrast and audit checks every change has to pass, and the decision records behind them.',
      source: 'https://github.com/dsj7419/danjohnson.dev',
      writeUp: { label: 'How I build', href: '/how-i-build' },
    },
  ],
  capabilities: [
    {
      title: 'Product Engineering',
      description:
        'I design and build complete products — from concept to production — with a focus on usability, performance, and maintainability.',
    },
    {
      title: 'System Architecture',
      description:
        'I design scalable, maintainable architectures that support real-world product growth and operational complexity.',
    },
    {
      title: 'AI & Automation',
      description:
        'I build AI-powered tools and automation systems that turn complex workflows into reliable, repeatable processes.',
    },
    {
      title: 'Performance & Scalability',
      description:
        'I optimize systems for speed, efficiency, and the ability to scale without rewriting from scratch.',
    },
    {
      title: 'Security & Reliability',
      description:
        'I build systems that are safe, predictable, and resilient — not just functional.',
    },
    {
      title: 'Designer & Stakeholder Collaboration',
      description:
        'I work closely with designers and stakeholders to translate ideas into real, working software.',
    },
  ],
} as const
