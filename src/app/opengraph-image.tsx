import { siteConfig } from '@/config/site'
import { renderShareImage, shareImageSize } from '@/lib/share-image'

export const alt = siteConfig.title
export const size = shareImageSize
export const contentType = 'image/png'

export default function OgImage() {
  return renderShareImage({
    eyebrow: 'Product Engineer & Systems Architect',
    title: siteConfig.name,
    description: siteConfig.description,
    note: 'danjohnson.dev',
  })
}
