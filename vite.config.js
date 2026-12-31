import { mkdir, readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

import { getAllRouteMeta } from './src/data/routeMeta.js'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

const portfolioBaseRedirect = {
  name: 'portfolio-base-redirect',
  configureServer(server) {
    server.middlewares.use((request, _response, next) => {
      const [pathname, query] = (request.url || '').split('?')

      if (pathname === '/portfolio') {
        request.url = `/portfolio/${query ? `?${query}` : ''}`
      }

      next()
    })
  },
}

const escapeHtml = (value) => value
  .replace(/&/g, '&amp;')
  .replace(/"/g, '&quot;')
  .replace(/</g, '&lt;')
  .replace(/>/g, '&gt;')

function replaceOnce(html, pattern, replacement) {
  if (!pattern.test(html)) throw new Error(`route-pages: ${pattern} not found in index.html`)
  return html.replace(pattern, () => replacement)
}

function renderRoutePage(template, { title, description, image, url }) {
  const meta = {
    'name="description"': description,
    'property="og:title"': title,
    'property="og:description"': description,
    'property="og:image"': image,
    'property="og:url"': url,
    'name="twitter:title"': title,
    'name="twitter:description"': description,
    'name="twitter:image"': image,
  }
  let html = replaceOnce(template, /<title>[^<]*<\/title>/, `<title>${escapeHtml(title)}</title>`)
  html = replaceOnce(html, /<link rel="canonical"[^>]*>/, `<link rel="canonical" href="${escapeHtml(url)}">`)
  for (const [key, value] of Object.entries(meta)) {
    html = replaceOnce(html, new RegExp(`<meta ${key}[^>]*>`), `<meta ${key} content="${escapeHtml(value)}">`)
  }
  return html
}

// GitHub Pages has no SPA fallback, so each route gets a real page instead of a 404 redirect.
const routePages = {
  name: 'route-pages',
  apply: 'build',
  async closeBundle() {
    const dist = path.resolve(__dirname, 'dist')
    const template = await readFile(path.join(dist, 'index.html'), 'utf8')
    const pages = getAllRouteMeta()
    for (const page of pages) {
      const html = renderRoutePage(template, page)
      const file = path.join(dist, `${page.route}.html`)
      await mkdir(path.dirname(file), { recursive: true })
      await writeFile(file, html)
      // A route that is also a folder (/projects) needs an index for its trailing-slash URL.
      if (pages.some((other) => other.route.startsWith(`${page.route}/`))) {
        await mkdir(path.join(dist, page.route), { recursive: true })
        await writeFile(path.join(dist, page.route, 'index.html'), html)
      }
    }
  },
}

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [portfolioBaseRedirect, react(), routePages],
  base: '/portfolio/',
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  server: {
    port: 3000,
    open: '/portfolio/',
  }
})
