import type { ComponentPropsWithoutRef } from 'react'
import { cx } from '../../lib/cx'

export function Container({
  className,
  ...props
}: ComponentPropsWithoutRef<'div'>) {
  return (
    <div
      className={cx(
        'mx-auto w-full max-w-page px-6 sm:px-10 lg:px-14',
        className,
      )}
      {...props}
    />
  )
}
