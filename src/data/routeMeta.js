import { apps } from './apps.js'
import { projects } from './projects.js'

// Shared by the running app and by the build step that writes one HTML page per route.
export const siteUrl = 'https://stato10.github.io/portfolio'

const defaults = {
  title: 'STATO OS — Software Engineer / AI Systems Builder',
  description: 'STATO OS — the interactive portfolio of Avraham Stato, software engineer and AI systems builder.',
  image: 'https://res.cloudinary.com/dpz2lh8hu/image/upload/v1753432895/a77c4ee3-ec88-421d-ad2b-1cacfc6e612b_eowqiu.png',
}

export function getRouteMeta({ project = null, app = null } = {}) {
  const item = project || app
  const route = project ? `/projects/${project.slug}` : app?.route || '/'
  return {
    route,
    title: item ? `${item.title} — STATO OS` : defaults.title,
    description: item?.description || defaults.description,
    image: project?.media?.thumbnail || defaults.image,
    url: `${siteUrl}${route}`,
  }
}

export const getAllRouteMeta = () => [
  ...apps.filter((app) => app.route).map((app) => getRouteMeta({ app })),
  ...projects.map((project) => getRouteMeta({ project })),
]
