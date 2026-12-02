/**
 * Content model.
 *
 * Any field typed as `Content` is either real text or an explicit placeholder.
 * Placeholders render with a dashed underline (see `<ContentText />`), so
 * missing information is always visible rather than silently invented.
 */
export interface Placeholder {
  readonly placeholder: string
}

export type Content = string | Placeholder

export const todo = (label: string): Placeholder => ({ placeholder: label })

export const isPlaceholder = (value: Content): value is Placeholder =>
  typeof value !== 'string'

export interface NavItem {
  readonly label: string
  readonly to: string
}

export interface SocialLink {
  readonly id: 'github' | 'linkedin'
  readonly label: string
  readonly href: string
}

export interface Profile {
  readonly name: string
  readonly interests: readonly string[]
  readonly intro: string
}

export type PreviewKind = 'network' | 'series' | 'layers'

export interface Project {
  readonly slug: string
  readonly title: Content
  readonly summary: Content
  readonly category: Content
  readonly year: Content
  readonly preview: {
    /** Which placeholder drawing to show until a real image is supplied. */
    readonly kind: PreviewKind
    /** Real screenshot/preview. When set, it replaces the drawing. */
    readonly image?: string
    readonly alt?: string
  }
}

export interface ExperienceEntry {
  readonly id: string
  readonly company: Content
  readonly position: Content
  readonly dates: Content
}

export interface Education {
  readonly institution: string
  readonly shortName: string
  readonly field: string
  readonly minor: string
  readonly dates: Content
  /** Path to the WPI logo (e.g. `/wpi-logo.svg` in `public/`). Slot is shown empty until set. */
  readonly logo?: string
}
