import { globSync, readFileSync } from 'node:fs'

const ranges = readFileSync('public/fonts/unicodes.txt', 'utf8')
  .split(/\r?\n/)
  .filter((line) => line.startsWith('U+'))
  .map((line) => {
    const [from = '', to = from] = line.slice(2).split('-')
    return [Number.parseInt(from, 16), Number.parseInt(to, 16)] as const
  })

const isCovered = (char: string) => {
  const code = char.codePointAt(0) ?? 0
  return code < 0x20 || ranges.some(([from, to]) => code >= from && code <= to)
}

describe('font files', () => {
  // The fonts carry only the characters in unicodes.txt. Anything else would be drawn in a
  // different typeface in the middle of a sentence, which is easy to miss in review.
  it('contain every character the site uses', () => {
    const files = globSync('src/**/*.{mdx,ts,tsx}')
    expect(files.length).toBeGreaterThan(0)
    const missing = files.flatMap((file) =>
      [...new Set(readFileSync(file, 'utf8'))]
        .filter((char) => !isCovered(char))
        .map((char) => `${file}: ${char}`),
    )
    expect(missing).toEqual([])
  })
})
