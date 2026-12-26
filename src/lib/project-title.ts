const SEPARATOR = ' — '

type ProjectTitle = {
  name: string
  thesis: string | undefined
}

/** Case studies are titled "Name — What it is about"; layouts set the two halves apart. */
export function splitProjectTitle(title: string): ProjectTitle {
  const at = title.indexOf(SEPARATOR)
  if (at === -1) return { name: title, thesis: undefined }
  return { name: title.slice(0, at), thesis: title.slice(at + SEPARATOR.length) }
}
