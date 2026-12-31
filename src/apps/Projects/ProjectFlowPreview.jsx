// Stands in for a screenshot: shows how the project's parts connect.
export default function ProjectFlowPreview({ project, compact = false }) {
  const steps = compact ? project.architecture.flow.slice(0, 3) : project.architecture.flow
  return (
    <span className={`project-flow-preview${compact ? ' is-compact' : ''}`} aria-hidden={compact || undefined}>
      {steps.map((step) => (
        <span key={step.id} className="project-flow-step"><b>{step.label}</b>{!compact && <span>{step.detail}</span>}</span>
      ))}
    </span>
  )
}
