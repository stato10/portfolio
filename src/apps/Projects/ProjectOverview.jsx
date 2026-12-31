import { Activity, ArrowUpRight, CheckCircle2 } from 'lucide-react'
import ProjectMedia from './ProjectMedia'

export default function ProjectOverview({ project }) {
  return (
    <div className="project-overview">
      <section className="case-hero" style={{ '--project-accent': project.accent }}>
        <div className="case-hero-copy">
          <span className="app-kicker">{project.category} / {project.year}</span>
          <h2>{project.title}</h2>
          <p>{project.description}</p>
          <div className="case-status"><Activity /><span>{project.status}</span></div>
          <div className="case-hero-cues" aria-label="Project highlights">
            {project.stack.slice(0, 3).map((item) => <span key={item}>{item}</span>)}
          </div>
          {project.links.live && <a className="case-live-link" href={project.links.live} target="_blank" rel="noreferrer">{project.demoLabel || 'Live demo'} <ArrowUpRight /></a>}
          {project.demoNote && <p className="case-demo-note">{project.demoNote}</p>}
          {project.links.github && <a className="case-hero-link" href={project.links.github} target="_blank" rel="noreferrer">Source code <ArrowUpRight /></a>}
        </div>
        <div className="case-hero-visual" data-handoff-target="project-hero" data-project-id={project.id}>
          <ProjectMedia item={project.media.thumbnail ? { type: 'image', src: project.media.thumbnail, alt: `${project.title} product interface` } : null} project={project} title={project.title} priority className="case-hero-media" />
          {project.media.thumbnail && <span className="case-hero-signal">{project.capabilities.slice(0, 2).join(' · ')}</span>}
        </div>
      </section>

      <div className="case-narrative">
        <section><span>The problem</span><p>{project.problem}</p></section>
        <section><span>The solution</span><p>{project.solution}</p></section>
      </div>

      <section className="capability-panel">
        <header><span className="app-kicker">What it does</span></header>
        <div>{project.capabilities.map((capability) => <p key={capability}><CheckCircle2 />{capability}</p>)}</div>
      </section>
    </div>
  )
}
