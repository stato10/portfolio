import { ArrowUpRight, BriefcaseBusiness, GitFork, Link, Mail, Send, Sparkles, Workflow } from 'lucide-react'
import { experiencePath, profile } from '../../data/experience'
import { useOSStore } from '../../store/useOSStore'

const contactMethods = [
  { label: 'Email', value: profile.contact.email, href: `mailto:${profile.contact.email}`, icon: Mail },
  { label: 'LinkedIn', value: profile.contact.linkedinLabel, href: profile.contact.linkedin, icon: Link },
  { label: 'GitHub', value: profile.contact.githubLabel, href: profile.contact.github, icon: GitFork },
]

const fitAreas = [
  { icon: BriefcaseBusiness, title: experiencePath[2].label, copy: experiencePath[2].summary },
  { icon: Sparkles, title: experiencePath[3].label, copy: experiencePath[3].summary },
  { icon: Workflow, title: experiencePath[1].label, copy: experiencePath[1].summary },
]

export default function ContactApp() {
  const { openApp } = useOSStore()

  return (
    <div className="contact-app">
      <header className="contact-hero">
        <div><span>Contact</span><h2>Build something<br /><em>useful.</em></h2><p>For full stack developer roles and projects.</p></div>
        <aside><i /><span><small>Status</small><strong>Open to full stack roles</strong><p>{profile.location}</p></span></aside>
      </header>

      <div className="contact-workspace">
        <section className="contact-fit">
          <header><span>Best fit</span><strong>Where I can contribute</strong></header>
          <div>
            {fitAreas.map(({ icon: Icon, title, copy }, index) => (
              <article key={title}><span><Icon aria-hidden="true" /></span><div><small>0{index + 1}</small><strong>{title}</strong><p>{copy}</p></div></article>
            ))}
          </div>
          <button type="button" onClick={() => openApp('projects')}>Review selected work <ArrowUpRight /></button>
        </section>

        <section className="contact-channel-panel">
          <header><span>Get in touch</span><strong>Start a conversation</strong></header>
          <div className="contact-methods">
            {contactMethods.map(({ label, value, href, icon: Icon }) => (
              <a key={label} href={href} target={href.startsWith('http') ? '_blank' : undefined} rel={href.startsWith('http') ? 'noreferrer' : undefined}>
                <Icon /><span><small>{label}</small><strong>{value}</strong></span><ArrowUpRight />
              </a>
            ))}
          </div>
        </section>
      </div>

      <footer><i /><span>Open to full stack developer roles</span><a href={`mailto:${profile.contact.email}`}>Start conversation <Send /></a></footer>
    </div>
  )
}
