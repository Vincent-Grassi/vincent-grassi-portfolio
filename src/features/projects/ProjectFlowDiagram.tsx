import type { ReactNode } from 'react'
import type { ProjectFlowDiagram as FlowData } from '../../types/content'

/** Conceptual system-flow diagram using existing borders and type utilities. */
export function ProjectFlowDiagram({ diagram }: { diagram: FlowData }) {
  return (
    <figure className="border border-rule bg-paper/40 p-5 sm:p-6">
      <span className="sr-only">
        {diagram.entry} connects to {diagram.hub}
        {diagram.branches.map((b) => `, then ${b.via} to ${b.target}`).join('')}
      </span>
      <div aria-hidden className="mx-auto flex max-w-md flex-col items-stretch gap-3">
        <FlowNode>{diagram.entry}</FlowNode>
        <div className="mx-auto h-5 w-px bg-rule" />
        <FlowNode emphasis>{diagram.hub}</FlowNode>
        <div className="grid gap-3 sm:grid-cols-2">
          {diagram.branches.map((branch) => (
            <div key={branch.target} className="flex flex-col items-stretch gap-2">
              <div className="mx-auto h-3 w-px bg-rule" />
              <p className="annotation text-center">{branch.via}</p>
              <div className="mx-auto h-3 w-px bg-rule" />
              <FlowNode>{branch.target}</FlowNode>
            </div>
          ))}
        </div>
      </div>
      <figcaption className="annotation mt-4 text-center">
        Conceptual system architecture
      </figcaption>
    </figure>
  )
}

function FlowNode({
  children,
  emphasis,
}: {
  children: ReactNode
  emphasis?: boolean
}) {
  return (
    <div
      className={
        emphasis
          ? 'border border-rule bg-ivory px-3 py-2.5 text-center text-ui text-ink'
          : 'border border-rule bg-ivory px-3 py-2 text-center text-ui text-ink/80'
      }
    >
      {children}
    </div>
  )
}