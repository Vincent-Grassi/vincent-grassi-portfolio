/** Shared motion tokens. Global reduced-motion handling lives in `<MotionConfig>` (see App.tsx). */
export const ease = [0.22, 1, 0.36, 1] as const

export const duration = {
  fast: 0.25,
  base: 0.6,
  slow: 1.2,
} as const
