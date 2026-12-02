/** Minimal class-name joiner; avoids pulling in a dependency for one helper. */
export function cx(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(' ')
}
