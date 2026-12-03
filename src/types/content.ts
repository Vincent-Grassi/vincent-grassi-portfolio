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

/** Small Lucide icon shown centred in a preview frame that has no image yet. */
export type PreviewIcon = 'waves'

export interface ProjectVideo {
  /** Path under `public/`, e.g. `/videos/name.mp4`. */
  readonly src: string
  readonly title: string
  readonly poster?: string
}

export interface ProjectImage {
  readonly src: string
  readonly alt: string
  readonly caption?: string
  /** Intrinsic size; lets the browser reserve space and preserves the aspect ratio. */
  readonly width?: number
  readonly height?: number
}

/** Extra titled section on a detail page (e.g. "Dataset and Preprocessing"). */
export interface ProjectSection {
  readonly title: string
  readonly paragraphs?: readonly string[]
  readonly figures?: readonly ProjectImage[]
  /** Small mono note, e.g. a dataset attribution. */
  readonly note?: string
}

export interface ProjectMetric {
  readonly value: string
  readonly label: string
}

export interface ProjectResults {
  readonly metrics?: readonly ProjectMetric[]
  readonly summary?: string
  readonly table?: {
    readonly caption: string
    readonly columns: readonly string[]
    readonly rows: readonly (readonly string[])[]
    /** Index of a row to emphasise (e.g. the best configuration). */
    readonly highlightRow?: number
  }
  readonly figures?: readonly ProjectImage[]
}

export interface ProjectContribution {
  readonly label: string
  readonly text: string
}

export interface Project {
  readonly slug: string
  readonly title: Content
  readonly summary: Content
  readonly subtitle?: string
  readonly category: Content
  readonly year: Content
  /** Repository URL, shown as an external link. */
  readonly github?: string
  /** Shown as a quiet mono line (no badges). */
  readonly technologies?: readonly string[]
  /** Shorter list for the homepage card; falls back to `technologies`. */
  readonly featuredTechnologies?: readonly string[]
  /** Your role and the context (course, employer…) the project was built in. */
  readonly role?: string
  readonly context?: string
  /** e.g. "Academic team project". */
  readonly projectType?: string
  /** Detail-page content. Every section is optional and only renders when provided. */
  readonly overview?: Content
  /** Your individual contributions — shown prominently, before team-level features. */
  readonly contributionsIntro?: string
  readonly contributions?: readonly ProjectContribution[]
  readonly sections?: readonly ProjectSection[]
  readonly implementation?: readonly string[]
  /** Heading for `implementation` (default "Technical Implementation"). */
  readonly implementationTitle?: string
  /** Application (team-level) features. */
  readonly features?: readonly string[]
  readonly featuresNote?: string
  /** Paragraphs describing the system architecture. */
  readonly architecture?: readonly string[]
  readonly results?: ProjectResults
  readonly limitations?: string
  /** Native video player on the detail page (never shown on the homepage or grid). */
  readonly video?: ProjectVideo
  readonly screenshots?: readonly ProjectImage[]
  readonly preview: {
    /** Placeholder drawing to show until a real image is supplied. Omit for an empty frame. */
    readonly kind?: PreviewKind
    readonly icon?: PreviewIcon
    /** Real screenshot/preview (e.g. `/projects/name.png` in `public/`). Replaces the drawing. */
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
