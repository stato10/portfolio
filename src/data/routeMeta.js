import { apps } from './apps.js'
import { projects } from './projects.js'

// Shared by the running app and by the build step that writes one HTML page per route.
export const siteUrl = 'https://stato10.github.io/portfolio'

const defaults = {
  title: 'Avraham Stato | Junior Full Stack Developer',
  description: 'Portfolio of Avraham Stato, Junior Full Stack Developer: React, Next.js, Node.js, Python and PostgreSQL projects, with live demos and source code.',
  image: `${siteUrl}/images/share/default.jpg`,
}

// Link previews need absolute URLs, and 1200x630 JPG is the size every network accepts.
const shareImages = Object.fromEntries(['merkaz-crm', 'livekit-coach', 'kryo'].map((slug) => [slug, `${siteUrl}/images/share/${slug}.jpg`]))

function shareImage(project) {
  const thumbnail = project?.media?.thumbnail
  return shareImages[project?.slug] || (/^https:/.test(thumbnail || '') ? thumbnail : defaults.image)
}

export function getRouteMeta({ project = null, app = null } = {}) {
  const item = project || app
  const route = project ? `/projects/${project.slug}` : app?.route || '/'
  return {
    route,
    title: item ? `${item.title} | Avraham Stato` : defaults.title,
    description: item?.description || defaults.description,
    image: shareImage(project),
    url: `${siteUrl}${route}`,
  }
}

export const getAllRouteMeta = () => [
  ...apps.filter((app) => app.route).map((app) => getRouteMeta({ app })),
  ...projects.map((project) => getRouteMeta({ project })),
]
