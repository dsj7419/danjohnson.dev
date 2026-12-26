export type CurrentProject = {
  name: string
  /** True while it is being worked on; false for the work before it. */
  active: boolean
  /** Completes "Name, …": starts lower case and has no full stop. */
  summary: string
  language: string
  /** A page on this site. */
  href: string
}

export type Currently = {
  projects: readonly CurrentProject[]
  /** Availability, in plain words. */
  status: string
  /** YYYY-MM-DD; shown so staleness is visible to the owner before it is visible to visitors. */
  updated: string
}

const list = (projects: readonly CurrentProject[]) =>
  projects.map(({ name, summary }) => `${name}, ${summary}`).join(', and ')

/** The projects as prose, for the pages that show one line instead of the panel. */
export function benchSentence(projects: readonly CurrentProject[]): string {
  const now = projects.filter((project) => project.active)
  const earlier = projects.filter((project) => !project.active)
  return [
    ...(now.length > 0 ? [`Building ${list(now)}.`] : []),
    ...(earlier.length > 0 ? [`Before it: ${list(earlier)}.`] : []),
  ].join(' ')
}
