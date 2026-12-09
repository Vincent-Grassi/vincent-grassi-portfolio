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

/** Conceptual system-flow diagram (simple nodes and branches, no extra libraries). */
export interface ProjectFlowBranch {
  readonly via: string
  readonly target: string
}

export interface ProjectFlowDiagram {
  readonly entry: string
  readonly hub: string
  readonly branches: readonly ProjectFlowBranch[]
}

/** Extra titled section on a detail page (e.g. "Dataset and Preprocessing"). */
export interface ProjectSection {
  readonly title: string
  readonly paragraphs?: readonly string[]
  readonly figures?: readonly ProjectImage[]
  /** Two-up grid with one shared caption. */
  readonly imageGallery?: {
    readonly images: readonly ProjectImage[]
    readonly caption?: string
  }
  /** Renders `figures` beside paragraphs on medium screens and up. */
  readonly figuresAside?: boolean
  readonly flowDiagram?: ProjectFlowDiagram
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

export interface ProjectScheduleEntry {
  readonly label: string
  readonly dates: string
}

export interface Project {
  readonly slug: string
  readonly title: Content
  /** Shorter title for cards when `title` is long on the detail page. */
  readonly shortTitle?: string
  readonly summary: Content
  readonly subtitle?: string
  /** Optional second line on project cards (e.g. a geographic or program label). */
  readonly cardSubtitle?: string
  readonly category: Content
  readonly year: Content
  /** Repository URL, shown as an external link. */
  readonly github?: string
  readonly publication?: {
    readonly href: string
    readonly label: string
    readonly summary?: string
  }
  readonly schedule?: readonly ProjectScheduleEntry[]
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

/** Photograph or figure on an experience detail page. */
export interface ExperienceImage {
  readonly src: string
  readonly alt: string
  readonly caption?: string
  readonly width?: number
  readonly height?: number
}

export interface ExperienceHighlight {
  readonly value: string
  readonly label: string
}

/** One piece of work within a season (e.g. "Modernizing Sales Reporting"). */
export interface ExperienceWork {
  readonly title: string
  readonly paragraphs: readonly string[]
  readonly technologies?: readonly string[]
  readonly highlight?: ExperienceHighlight
  readonly figures?: readonly ExperienceImage[]
}

/** A distinct period at the same company (e.g. "Summer 2024"). */
export interface ExperienceSeason {
  readonly label: string
  readonly works: readonly ExperienceWork[]
}

/**
 * A company role written as a case study. Homepage cards and the Experience
 * index/detail pages all read from this shape — add a new entry to ship another company.
 */
export interface Experience {
  readonly slug: string
  readonly company: string
  readonly position: string
  readonly dates: string
  readonly location?: string
  /** Short homepage / tile blurb. */
  readonly summary: string
  readonly overview: string
  /** Path under `public/` for a company mark. When omitted, a quiet icon is shown. */
  readonly logo?: string
  /** Quiet mono line on the homepage card; keep shorter than full season tech lists. */
  readonly featuredTechnologies?: readonly string[]
  /** Multi-period roles (e.g. returning internships). */
  readonly seasons?: readonly ExperienceSeason[]
  /** Single-period roles: each work becomes its own section heading on the detail page. */
  readonly works?: readonly ExperienceWork[]
  /** Personal / closing photographs shown after the seasonal sections. */
  readonly closingFigures?: readonly ExperienceImage[]
}

export interface EducationGpa {
  readonly value: string
  readonly scale: string
}

export interface EducationFeaturedCourse {
  readonly title: string
  readonly paragraphs: readonly string[]
  readonly projectLink?: {
    readonly label: string
    readonly to: string
  }
}

export interface EducationCourseCategory {
  readonly title: string
  readonly courses: readonly string[]
}

export interface EducationAcademicProject {
  readonly program: string
  readonly title: string
  readonly context: string
  readonly summary: string
  readonly thumbnail?: {
    readonly src: string
    readonly alt: string
    readonly width?: number
    readonly height?: number
  }
  readonly projectLink?: {
    readonly label: string
    readonly to: string
  }
  readonly publicationLink?: {
    readonly label: string
    readonly href: string
  }
}

export interface EducationLeadershipEntry {
  readonly organization: string
  readonly role?: string
  readonly paragraphs: readonly string[]
  readonly highlight?: ExperienceHighlight
  readonly progression?: string
  readonly compact?: boolean
}

export interface EducationEarlyExperience {
  readonly school: string
  readonly location: string
  readonly organization: string
  readonly role: string
  readonly paragraphs: readonly string[]
  readonly highlights?: readonly ExperienceHighlight[]
  readonly skills?: readonly string[]
}

export interface Education {
  readonly institution: string
  readonly shortName: string
  readonly degree: string
  /** Short degree label for the homepage preview, e.g. "B.S. Computer Science". */
  readonly degreeShort: string
  readonly minor: string
  readonly location: string
  readonly expectedGraduation: string
  /** Centralized GPA; surfaced in credentials and the homepage preview. */
  readonly gpa: EducationGpa
  readonly credentials: readonly string[]
  readonly journeyTitle: string
  readonly journey: readonly string[]
  readonly featuredCourses: readonly EducationFeaturedCourse[]
  readonly courseCategories: readonly EducationCourseCategory[]
  readonly academicProjectsIntro: string
  readonly academicProjects: readonly EducationAcademicProject[]
  readonly leadership: readonly EducationLeadershipEntry[]
  readonly earlyExperience: EducationEarlyExperience
  /** Path under `public/` for a university mark. When omitted, a quiet icon is shown. */
  readonly logo?: string
}
