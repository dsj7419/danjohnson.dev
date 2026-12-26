import { readFile } from 'node:fs/promises'
import path from 'node:path'

import { ImageResponse } from 'next/og'

import { siteConfig } from '@/config/site'

export const shareImageSize = { width: 1200, height: 630 }

/** The light theme's tokens from globals.css; the image renderer does not read oklch(). */
const COLORS = {
  background: '#f9fafb',
  text: '#13171e',
  muted: '#52555b',
  border: '#d5d8db',
  accent: '#116bb5',
} as const

type ShareImage = {
  eyebrow: string
  title: string
  /** At most about 160 characters: three lines. */
  description?: string | undefined
  metrics?: readonly { value: string; label: string }[] | undefined
  /** Set opposite the site's name at the foot. */
  note: string
}

const font = (file: string) => readFile(path.join(process.cwd(), 'src/assets/fonts', file))

function titleSize(title: string): number {
  if (title.length > 60) return 60
  if (title.length > 30) return 68
  return 92
}

export async function renderShareImage({ eyebrow, title, description, metrics, note }: ShareImage) {
  const [serif, sans] = await Promise.all([font('og-serif.ttf'), font('og-sans.ttf')])

  return new ImageResponse(
    <div
      style={{
        background: COLORS.background,
        color: COLORS.text,
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        padding: '64px 72px 52px',
        fontFamily: 'Sans',
      }}
    >
      <div
        style={{
          display: 'flex',
          borderTop: `3px solid ${COLORS.text}`,
          paddingTop: '22px',
          fontSize: '26px',
          color: COLORS.muted,
        }}
      >
        {eyebrow}
      </div>

      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          flexGrow: 1,
          justifyContent: 'center',
          gap: '24px',
        }}
      >
        <div
          style={{
            display: 'flex',
            fontFamily: 'Serif',
            fontSize: `${titleSize(title)}px`,
            lineHeight: 1.12,
            letterSpacing: '-0.02em',
          }}
        >
          {title}
        </div>
        {description !== undefined && (
          <div
            style={{
              display: 'flex',
              fontSize: '28px',
              lineHeight: 1.45,
              color: COLORS.muted,
              maxWidth: '960px',
            }}
          >
            {description}
          </div>
        )}
      </div>

      {metrics !== undefined && metrics.length > 0 && (
        <div style={{ display: 'flex', gap: '36px', paddingBottom: '32px' }}>
          {metrics.map((metric) => (
            <div key={metric.label} style={{ display: 'flex', flexDirection: 'column' }}>
              <div style={{ display: 'flex', fontSize: '36px', color: COLORS.accent }}>
                {metric.value}
              </div>
              <div
                style={{
                  display: 'flex',
                  fontSize: '21px',
                  color: COLORS.muted,
                  maxWidth: '240px',
                }}
              >
                {metric.label}
              </div>
            </div>
          ))}
        </div>
      )}

      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'baseline',
          borderTop: `1px solid ${COLORS.border}`,
          paddingTop: '20px',
          fontSize: '24px',
          color: COLORS.muted,
        }}
      >
        <div style={{ display: 'flex', fontFamily: 'Serif', color: COLORS.text }}>
          {siteConfig.name}
        </div>
        <div style={{ display: 'flex' }}>{note}</div>
      </div>
    </div>,
    {
      ...shareImageSize,
      fonts: [
        { name: 'Serif', data: serif, weight: 400, style: 'normal' },
        { name: 'Sans', data: sans, weight: 400, style: 'normal' },
      ],
    },
  )
}
