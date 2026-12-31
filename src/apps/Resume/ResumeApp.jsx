import { BriefcaseBusiness, Download, ExternalLink, FileText, GraduationCap, Layers3, Mail } from 'lucide-react'
import { profile, resumeHighlights, workExperience } from '../../data/experience'
import { projects } from '../../data/projects'
import { skillGroups } from '../../data/skills'

export default function ResumeApp() {
  return (
    <div className="resume-app">
      <header className="resume-toolbar">
        <div><FileText /><span><strong>Avraham-Stato-Resume</strong><small>One page · Updated December 2026</small></span></div>
        <nav aria-label="Resume actions">
          <a className="is-primary" href={profile.resumeUrl} target="_blank" rel="noreferrer">Open PDF <ExternalLink /></a>
          <a href={profile.resumeUrl} download={profile.resumeFileName}>Download <Download /></a>
        </nav>
      </header>

      <article className="resume-document">
        <header className="resume-hero">
          <span>Resume</span>
          <h2>{profile.name}</h2>
          <p>{profile.title}</p>
          <div>
            <a href={`mailto:${profile.contact.email}`}><Mail /> {profile.contact.email}</a>
            <a href={profile.contact.linkedin} target="_blank" rel="noreferrer">LinkedIn <ExternalLink /></a>
            <a href={profile.contact.github} target="_blank" rel="noreferrer">GitHub <ExternalLink /></a>
          </div>
        </header>

        <section className="resume-snapshot" aria-label="Resume snapshot">
          <article><BriefcaseBusiness aria-hidden="true" /><span><small>Current role</small><strong>{workExperience[0].role}</strong><p>{workExperience[0].company} · {workExperience[0].period}</p></span></article>
          <article><GraduationCap aria-hidden="true" /><span><small>Education</small><strong>{profile.education.credential}</strong><p>{profile.education.institution} · {profile.education.period}</p></span></article>
          <article><Layers3 aria-hidden="true" /><span><small>Projects</small><strong>{projects.length} on this site</strong><p>{projects.filter((project) => project.links.live).length} with a public demo</p></span></article>
        </section>

        <section className="resume-section resume-profile">
          <p className="resume-section-label">Summary</p>
          <div><p>{profile.summary}</p></div>
        </section>

        <section className="resume-section">
          <p className="resume-section-label">Experience</p>
          <div className="resume-timeline">
            {workExperience.map((item) => (
              <div key={`${item.company}-${item.period}`}>
                <time>{item.period}</time>
                <span><h3>{item.role}</h3><strong>{item.company}</strong><p>{item.summary}</p>{item.achievements && <ul className="work-achievements">{item.achievements.map((achievement) => <li key={achievement}>{achievement}</li>)}</ul>}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="resume-section">
          <p className="resume-section-label">Education</p>
          <div className="resume-education">
            <span><h3>{profile.education.credential}</h3><strong>{profile.education.institution}</strong><p>{profile.education.specialization} · {profile.education.period} · Capstone project ({profile.education.capstone})</p></span>
            <b>{profile.education.capstoneGrade}</b>
          </div>
        </section>

        <section className="resume-section">
          <p className="resume-section-label">Skills</p>
          <div className="resume-capabilities">
            {skillGroups.map((group) => <div key={group.id}><strong>{group.label}</strong><p>{group.skills.join(', ')}</p></div>)}
          </div>
        </section>

        <footer className="resume-proof">
          {resumeHighlights.map((highlight) => <span key={highlight}>{highlight}</span>)}
        </footer>
      </article>
    </div>
  )
}
