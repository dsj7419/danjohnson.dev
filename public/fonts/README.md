# Fonts

Self-hosted variable fonts, loaded through `next/font/local` in `src/lib/fonts.ts`. All three are
licensed under the SIL Open Font License 1.1; each upstream licence text, with its copyright line
and reserved font names, is in `licenses/`.

| File                              | Family         | Source                                      | Licence                           |
| --------------------------------- | -------------- | ------------------------------------------- | --------------------------------- |
| `inter-var.woff2`                 | Inter          | https://github.com/rsms/inter               | `licenses/inter-OFL.txt`          |
| `inter-var-italic.woff2`          | Inter          | https://github.com/rsms/inter               | `licenses/inter-OFL.txt`          |
| `source-serif-4-var.woff2`        | Source Serif 4 | https://github.com/adobe-fonts/source-serif | `licenses/source-serif-4-OFL.txt` |
| `source-serif-4-var-italic.woff2` | Source Serif 4 | https://github.com/adobe-fonts/source-serif | `licenses/source-serif-4-OFL.txt` |
| `jetbrains-mono-var.woff2`        | JetBrains Mono | https://github.com/JetBrains/JetBrainsMono  | `licenses/jetbrains-mono-OFL.txt` |

## Integrity

SHA-256 of the files as committed. Recompute with `sha256sum public/fonts/*.woff2` after any
replacement and update this table in the same commit.

| File                              | Bytes  | SHA-256                                                            |
| --------------------------------- | ------ | ------------------------------------------------------------------ |
| `inter-var.woff2`                 | 73272  | `5b1f7a8aa8c42b60029d20194dbc0101328e8a9a1d314e744b8d7a783f88f5c1` |
| `inter-var-italic.woff2`          | 80216  | `55e25984749ab78fd78cf12420599bab9e5d9e8fde676f7711318f815987d2aa` |
| `source-serif-4-var.woff2`        | 131236 | `a555a2a79222206d1aa7a316c136f2fc10d2f94ac8d6999d2845f77fb26b136b` |
| `source-serif-4-var-italic.woff2` | 139372 | `49f79f032258e6bc94b6c5e7cadb8484cc8c25d303ad95cb5b2645f31cf2653b` |
| `jetbrains-mono-var.woff2`        | 32536  | `d06db5c372b96756b6be2882b7075349cd33c0f30874a1a456b19a7fd1dee8c9` |

## Subsetting

The files were cut down on 2026-12-26 from Inter 4.001, Source Serif 4 4.005 and JetBrains Mono
2.304 to the characters in `unicodes.txt`, which took them from 1.55 MB to 0.44 MB. Weight and
optical-size axes and the default OpenType features are kept, plus `tnum`, which browsers use to
line up the numbers of a list. To add characters, edit
`unicodes.txt`, start again from the upstream files, and run for each one (needs
`pip install fonttools brotli`):

```sh
pyftsubset UPSTREAM.woff2 --unicodes-file=unicodes.txt --flavor=woff2 \
  --layout-features+=tnum --name-IDs=0,1,2,3,4,5,6,13,14 --output-file=NAME.woff2
```

Add `--obfuscate-names` for the two Source Serif files: their licence reserves the name "Source"
for unmodified versions. `tests/content/font-coverage.test.ts` fails when a page uses a character
that is not in the list. `jetbrains-mono-var.woff2` is a single regular weight, not a variable font.

## Share images

`src/assets/fonts/og-serif.ttf` and `og-sans.ttf` are single weights of Source Serif 4 (600, display
size) and Inter (400), with the characters in `unicodes.txt`. Only the link-preview images use them,
at build time (`src/lib/share-image.tsx`); visitors never download them. They are TrueType because
the image renderer reads neither variable fonts nor WOFF2, and have no kerning because it draws
kerned letters without measuring them, which leaves gaps between words. The letters in `src/app/icon.svg` are
outlines of the same serif, so the favicon needs no font.
