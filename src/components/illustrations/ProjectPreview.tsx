import type { ReactNode } from 'react'
import { Waves } from 'lucide-react'
import { cx } from '../../lib/cx'
import type { PreviewIcon, PreviewKind, Project } from '../../types/content'

/**
 * Preview frame for a project. Shows the real image when `preview.image`
 * is set, otherwise one of three placeholder drawings (clearly captioned).
 * Drawings share a 480×360 viewBox and keep their content in the middle band
 * so they crop cleanly at 4:3 and 16:10.
 */

function Network() {
  const layers = [3, 5, 5, 2]
  const xs = [96, 204, 312, 408]
  const coords = layers.map((count, l) =>
    Array.from({ length: count }, (_, i) => ({
      x: xs[l],
      y: 180 + (i - (count - 1) / 2) * 44,
    })),
  )
  // One highlighted route through the graph.
  const route = [coords[0][1], coords[1][3], coords[2][1], coords[3][0]]

  return (
    <>
      <g className="stroke-rule" strokeWidth="1">
        {coords.slice(0, -1).flatMap((layer, l) =>
          layer.flatMap((a, i) =>
            coords[l + 1].map((b, j) => (
              <line key={`${l}-${i}-${j}`} x1={a.x} y1={a.y} x2={b.x} y2={b.y} />
            )),
          ),
        )}
      </g>
      <polyline
        points={route.map((p) => `${p.x},${p.y}`).join(' ')}
        fill="none"
        className="stroke-crimson"
        strokeWidth="1.5"
      />
      {coords.flat().map((p, i) => {
        const hot = route.includes(p)
        return (
          <circle
            key={i}
            cx={p.x}
            cy={p.y}
            r={hot ? 6 : 5}
            className={hot ? 'fill-crimson stroke-crimson' : 'fill-ivory stroke-ink'}
            strokeWidth="1.25"
          />
        )
      })}
    </>
  )
}

function Series() {
  // [low, high, open, close] in SVG y — smaller is higher.
  const bars = [
    [236, 272, 262, 246],
    [226, 266, 246, 256],
    [214, 258, 256, 232],
    [208, 244, 232, 238],
    [222, 252, 238, 246],
    [196, 250, 246, 208],
    [180, 224, 208, 194],
    [172, 216, 194, 204],
    [160, 210, 204, 172],
    [146, 190, 172, 156],
    [140, 184, 156, 170],
    [112, 176, 170, 124],
  ] as const

  return (
    <>
      <g className="stroke-rule" strokeWidth="1" strokeDasharray="2 5">
        {[1, 2, 3, 4].map((i) => (
          <line key={i} x1="56" x2="432" y1={290 - i * 50} y2={290 - i * 50} />
        ))}
      </g>
      <line x1="56" x2="432" y1="290" y2="290" className="stroke-ink" strokeWidth="1" />
      <line x1="56" x2="56" y1="70" y2="290" className="stroke-ink" strokeWidth="1" />
      {bars.map(([hi, lo, open, close], i) => {
        const x = 84 + i * 30
        const up = close < open
        const last = i >= bars.length - 2
        return (
          <g key={i}>
            <line x1={x} x2={x} y1={hi} y2={lo} className={last ? 'stroke-crimson' : 'stroke-ink'} strokeWidth="1.25" />
            <rect
              x={x - 7}
              y={Math.min(open, close)}
              width="14"
              height={Math.abs(open - close)}
              strokeWidth="1.25"
              className={cx(
                last ? 'stroke-crimson' : 'stroke-ink',
                up ? (last ? 'fill-crimson' : 'fill-ink') : 'fill-ivory',
              )}
            />
          </g>
        )
      })}
    </>
  )
}

function Layers() {
  const slab = (cy: number, tone: 'ink' | 'crimson') => (
    <path
      d={`M136 ${cy} L240 ${cy - 52} L344 ${cy} L240 ${cy + 52} Z`}
      className={cx('fill-ivory', tone === 'crimson' ? 'stroke-crimson' : 'stroke-ink')}
      strokeWidth="1.25"
      strokeLinejoin="round"
    />
  )
  return (
    <>
      <g className="stroke-muted" strokeWidth="1" strokeDasharray="2 5">
        <line x1="240" x2="240" y1="80" y2="300" />
      </g>
      {slab(250, 'ink')}
      {slab(204, 'ink')}
      {slab(158, 'crimson')}
      <circle cx="240" cy="158" r="4" className="fill-crimson" />
      <g className="stroke-muted" strokeWidth="1" fill="none">
        <path d="M344 158 H392 M344 204 H392 M344 250 H392" />
      </g>
    </>
  )
}

const drawings: Record<PreviewKind, () => ReactNode> = {
  network: Network,
  series: Series,
  layers: Layers,
}

const icons = { waves: Waves } satisfies Record<PreviewIcon, typeof Waves>

interface ProjectPreviewProps {
  preview: Project['preview']
  className?: string
}

export function ProjectPreview({ preview, className }: ProjectPreviewProps) {
  const Drawing = preview.kind ? drawings[preview.kind] : undefined
  const Icon = preview.icon ? icons[preview.icon] : undefined

  return (
    <div
      className={cx(
        'relative isolate overflow-hidden border border-rule bg-paper',
        className,
      )}
    >
      {preview.image ? (
        <img
          src={preview.image}
          alt={preview.alt ?? ''}
          className="size-full object-cover transition-transform duration-700 ease-editorial group-hover:scale-[1.03]"
        />
      ) : Icon ? (
        // Same size / stroke as the project arrow icons; quiet until a real image exists.
        <div className="flex size-full items-center justify-center text-muted-deep">
          <Icon size={18} strokeWidth={1.5} aria-hidden="true" />
        </div>
      ) : !Drawing ? (
        // No image yet and no drawing requested: an empty frame reserved for a screenshot.
        <span className="annotation absolute bottom-3 left-4">
          Screenshot to come
        </span>
      ) : (
        <>
          <svg
            viewBox="0 0 480 360"
            preserveAspectRatio="xMidYMid slice"
            className="size-full transition-transform duration-700 ease-editorial group-hover:scale-[1.03]"
            role="presentation"
            aria-hidden="true"
            focusable="false"
          >
            <Drawing />
          </svg>
          <span className="annotation absolute bottom-3 left-4">
            Preview placeholder
          </span>
        </>
      )}
    </div>
  )
}
