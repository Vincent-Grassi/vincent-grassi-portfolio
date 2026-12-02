import { motion, useReducedMotion } from 'motion/react'
import { ease } from '../../lib/motion'
import { cx } from '../../lib/cx'

/**
 * Hero illustration: a smoothed signal rising out of noise, with a small
 * node graph above it. It nods to finance (series), AI (graph) and
 * engineering (drafting marks) without being literal. Decorative only.
 */

const X0 = 24
const STEP = 29
const BASE_Y = 420

// Underlying signal, one value per x step (SVG y — smaller is higher).
const SIGNAL = [372, 366, 346, 352, 322, 330, 290, 262, 270, 214, 186, 168, 120]
// Deterministic "noise" offsets so the render is stable across reloads.
const NOISE = [8, -10, 12, -6, 14, -12, 9, -14, 11, -9, 13, -8, 6]

const points = SIGNAL.map((y, i) => ({ x: X0 + i * STEP, y }))
const noisePoints = points.map((p, i) => ({ x: p.x, y: p.y + NOISE[i] }))

/** Catmull–Rom → cubic Bézier, for a smooth path through the points. */
function smoothPath(pts: ReadonlyArray<{ x: number; y: number }>) {
  let d = `M${pts[0].x} ${pts[0].y}`
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] ?? pts[i]
    const p1 = pts[i]
    const p2 = pts[i + 1]
    const p3 = pts[i + 2] ?? p2
    const c1x = p1.x + (p2.x - p0.x) / 6
    const c1y = p1.y + (p2.y - p0.y) / 6
    const c2x = p2.x - (p3.x - p1.x) / 6
    const c2y = p2.y - (p3.y - p1.y) / 6
    d += ` C${c1x.toFixed(1)} ${c1y.toFixed(1)} ${c2x.toFixed(1)} ${c2y.toFixed(1)} ${p2.x} ${p2.y}`
  }
  return d
}

const signalPath = smoothPath(points)
const areaPath = `${signalPath} L${points.at(-1)!.x} ${BASE_Y} L${X0} ${BASE_Y} Z`
const noisePath = noisePoints
  .map((p, i) => `${i === 0 ? 'M' : 'L'}${p.x} ${p.y}`)
  .join(' ')

const MARK = points[9]

const nodes = [
  { x: 70, y: 84 },
  { x: 128, y: 52 },
  { x: 118, y: 118 },
  { x: 186, y: 88 },
  { x: 176, y: 154 },
  { x: 62, y: 156 },
]
const edges: ReadonlyArray<readonly [number, number]> = [
  [0, 1],
  [0, 2],
  [1, 2],
  [1, 3],
  [2, 3],
  [2, 4],
  [3, 4],
  [0, 5],
  [5, 2],
]

export function HeroFigure({ className }: { className?: string }) {
  const reduce = useReducedMotion()
  const draw = (delay: number, seconds: number) => ({
    initial: reduce ? false : { pathLength: 0 },
    animate: { pathLength: 1 },
    transition: { duration: seconds, delay, ease },
  }) as const
  const fade = (delay: number) => ({
    initial: reduce ? false : { opacity: 0 },
    animate: { opacity: 1 },
    transition: { duration: 0.8, delay, ease },
  }) as const

  return (
    <svg
      viewBox="0 0 400 470"
      className={cx('group', className)}
      role="presentation"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <pattern
          id="hero-hatch"
          width="7"
          height="7"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(45)"
        >
          <line x1="0" y1="0" x2="0" y2="7" className="stroke-rule" strokeWidth="1" />
        </pattern>
        <clipPath id="hero-plot">
          <rect x={X0} y="24" width={400 - X0 * 2 + 4} height={BASE_Y - 24} />
        </clipPath>
      </defs>

      {/* Drafting grid */}
      <g className="stroke-rule" strokeWidth="1" strokeDasharray="2 5">
        {[1, 2, 3, 4, 5].map((i) => (
          <line key={i} x1={X0} x2="380" y1={BASE_Y - i * 66} y2={BASE_Y - i * 66} />
        ))}
      </g>

      {/* Corner crop marks */}
      <g className="stroke-muted" strokeWidth="1" fill="none">
        <path d={`M${X0} 40 V24 H${X0 + 16}`} />
        <path d={`M380 40 V24 H364`} />
      </g>

      {/* Network (AI) */}
      <motion.g {...fade(0.2)}>
        {edges.map(([a, b]) => (
          <line
            key={`${a}-${b}`}
            x1={nodes[a].x}
            y1={nodes[a].y}
            x2={nodes[b].x}
            y2={nodes[b].y}
            className="stroke-muted transition-colors duration-500 group-hover:stroke-ink"
            strokeWidth="0.75"
          />
        ))}
        {nodes.map((n, i) => (
          <circle
            key={i}
            cx={n.x}
            cy={n.y}
            r="4.5"
            className="fill-ivory stroke-ink"
            strokeWidth="1.25"
          />
        ))}
      </motion.g>

      {/* Series (fintech) */}
      <g clipPath="url(#hero-plot)">
        <motion.path d={areaPath} fill="url(#hero-hatch)" {...fade(1.1)} />
        <motion.path
          d={noisePath}
          fill="none"
          className="stroke-muted transition-colors duration-500 group-hover:stroke-ink"
          strokeWidth="1"
          strokeLinejoin="round"
          {...draw(0.3, 1.8)}
        />
        <motion.path
          d={signalPath}
          fill="none"
          className="stroke-ink"
          strokeWidth="2"
          strokeLinecap="round"
          {...draw(0.4, 1.8)}
        />
      </g>

      {/* Axis */}
      <line x1={X0} x2="380" y1={BASE_Y} y2={BASE_Y} className="stroke-ink" strokeWidth="1" />
      {points.map((p, i) => (
        <line
          key={i}
          x1={p.x}
          x2={p.x}
          y1={BASE_Y}
          y2={BASE_Y + (i % 4 === 0 ? 7 : 4)}
          className="stroke-ink"
          strokeWidth="1"
        />
      ))}

      {/* Annotated point */}
      <motion.g {...fade(1.6)}>
        <line
          x1={MARK.x}
          x2={MARK.x}
          y1={MARK.y}
          y2={BASE_Y}
          className="stroke-crimson"
          strokeWidth="1"
          strokeDasharray="3 4"
        />
        <circle
          cx={MARK.x}
          cy={MARK.y}
          r="9"
          className="origin-center fill-none stroke-crimson transition-transform duration-500 ease-editorial [transform-box:fill-box] group-hover:scale-[1.45]"
          strokeWidth="1"
        />
        <circle cx={MARK.x} cy={MARK.y} r="3.5" className="fill-crimson" />
        <path
          d={`M${MARK.x - 7} ${MARK.y - 7} L${MARK.x - 26} ${MARK.y - 30} H${MARK.x - 70}`}
          className="stroke-crimson"
          fill="none"
          strokeWidth="1"
        />
        <text
          x={MARK.x - 70}
          y={MARK.y - 35}
          className="fill-crimson font-mono"
          fontSize="11"
          letterSpacing="0.5"
        >
          signal
        </text>
      </motion.g>

      <text
        x={X0}
        y={BASE_Y + 36}
        className="fill-muted-deep font-mono"
        fontSize="10.5"
        letterSpacing="0.5"
      >
        fig. signal over noise
      </text>
    </svg>
  )
}
