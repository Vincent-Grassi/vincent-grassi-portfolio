/** Understated numeric highlight (GPA, budget, participation, etc.). */
export function StatHighlight({
  value,
  label,
  compact,
}: {
  value: string
  label: string
  /** Slightly smaller type for secondary sections (e.g. high school). */
  compact?: boolean
}) {
  return (
    <div className="border-y border-rule py-5">
      <p
        className={
          compact
            ? 'font-serif text-title leading-none tracking-tight text-ink'
            : 'font-serif text-page leading-none tracking-tight text-ink'
        }
      >
        {value}
      </p>
      <p className="annotation mt-3 max-w-prose">{label}</p>
    </div>
  )
}