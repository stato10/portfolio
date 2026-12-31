import { ArrowUpRight } from 'lucide-react'
import { useState } from 'react'
import { projects, projectById } from '../../data/projects'
import { preloadProjectLaunchMedia } from '../../motion/projectLaunchMedia'
import { useOSStore } from '../../store/useOSStore'
import ProjectMedia from '../Projects/ProjectMedia'

const aiProjects = projects.filter((project) => /AI|Realtime|Decision/i.test(`${project.category} ${project.stack.join(' ')}`))

export default function AILabApp() {
  const [selectedId, setSelectedId] = useState(aiProjects[0]?.id)
  const { launchProject } = useOSStore()
  const project = projectById.get(selectedId) || aiProjects[0]

  if (!project) return <div className="lab-empty">No AI experiments are available.</div>

  return (
    <div className="ai-lab-app">
      <aside className="lab-library">
        <header>
          <div><strong>AI Lab</strong><small>AI and realtime projects</small></div>
          <span>{aiProjects.length} projects</span>
        </header>
        <p>Projects</p>
        <nav aria-label="AI projects">
          {aiProjects.map((item, index) => (
            <button
              type="button"
              key={item.id}
              className={item.id === project.id ? 'is-active' : ''}
              onClick={() => setSelectedId(item.id)}
              onPointerEnter={() => preloadProjectLaunchMedia(item)}
              onFocus={() => preloadProjectLaunchMedia(item)}
            >
              <span>{String(index + 1).padStart(2, '0')}</span>
              <strong>{item.shortTitle}</strong>
              <small>{item.category}</small>
            </button>
          ))}
        </nav>
        <footer><i /> AI used as part of real products.</footer>
      </aside>

      <div className="lab-workspace">
        <section className="lab-hero">
          <div className="lab-hero-copy">
            <h2>{project.title}</h2>
            <p>{project.description}</p>
            <div className="lab-hero-actions">
              <button type="button" onClick={() => launchProject(project.id)}>Open case study <ArrowUpRight /></button>
              {project.links.live && <a href={project.links.live} target="_blank" rel="noreferrer">{project.demoLabel || 'Live demo'}</a>}
              {project.links.github && <a href={project.links.github} target="_blank" rel="noreferrer">Source code</a>}
            </div>
            {project.demoNote && <p className="case-demo-note">{project.demoNote}</p>}
            <dl className="lab-case-meta">
              <div><dt>Discipline</dt><dd>{project.category}</dd></div>
              <div><dt>Period</dt><dd>{project.year}</dd></div>
            </dl>
          </div>
          <figure className="lab-hero-evidence">
            <ProjectMedia key={project.id} item={project.media.thumbnail} project={project} title={project.title} priority className="lab-preview" />
            <strong className="lab-status"><i />{project.status}</strong>
            <figcaption><span>{project.shortTitle}</span><span>{project.media.thumbnail ? 'Product screenshot' : 'How it works'}</span></figcaption>
          </figure>
        </section>

        <div className="lab-detail-grid">
          <section className="lab-panel lab-capabilities">
            <header><strong>Product capabilities</strong><small>What the system can do</small></header>
            <ul>{project.capabilities.map((item) => <li key={item}>{item}</li>)}</ul>
          </section>

          <section className="lab-panel lab-pipeline">
            <header><strong>How it works</strong><small>From input to result</small></header>
            <ol>{project.architecture.flow.map((node, index) => <li key={node.id}><i>{index + 1}</i><span><strong>{node.label}</strong><small>{node.detail}</small></span></li>)}</ol>
          </section>

          <section className="lab-panel lab-stack">
            <header><strong>Stack</strong><small>Main technologies</small></header>
            <ul>{project.stack.map((item) => <li key={item}>{item}</li>)}</ul>
          </section>
        </div>
      </div>
    </div>
  )
}
