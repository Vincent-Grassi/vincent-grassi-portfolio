import { isPlaceholder, type Content } from '../../types/content'

/** Renders real text as-is, and placeholders as clearly marked `[bracketed]` text. */
export function ContentText({ value }: { value: Content }) {
  if (!isPlaceholder(value)) return <>{value}</>

  return (
    <span
      className="placeholder"
      title="Placeholder — replace in src/data"
    >
      [{value.placeholder}]
    </span>
  )
}
