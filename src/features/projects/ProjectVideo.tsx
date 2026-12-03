import type { ProjectVideo as ProjectVideoData } from '../../types/content'

/**
 * Native, responsive video player. No autoplay, and `preload="none"` so the
 * (large) file is only fetched when the visitor presses play. Native controls
 * include fullscreen.
 */
export function ProjectVideo({ video }: { video: ProjectVideoData }) {
  return (
    <figure>
      <video
        controls
        playsInline
        preload="none"
        poster={video.poster}
        aria-label={video.title}
        className="aspect-video w-full border border-rule bg-ink"
      >
        <source src={video.src} type="video/mp4" />
        Your browser can’t play this video.{' '}
        <a href={video.src} className="underline">
          Download it instead.
        </a>
      </video>
      <figcaption className="annotation mt-2">{video.title}</figcaption>
    </figure>
  )
}
