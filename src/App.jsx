import { useCallback, useEffect, useRef, useState } from 'react'
import { BrowserRouter, Navigate, Route, Routes, useLocation, useNavigate, useParams } from 'react-router-dom'
import BootScreen from './os/BootScreen'
import Desktop from './os/Desktop'
import { appByRoute } from './data/apps'
import { projectBySlug } from './data/projects'
import { getRouteMeta } from './data/routeMeta'
import { OSProvider, useOSStore } from './store/useOSStore'

const routerBase = (import.meta.env.BASE_URL || '/').replace(/\/$/, '') || '/'

function setMeta(selector, attribute, value) {
  const element = document.head.querySelector(selector)
  if (element) element.setAttribute(attribute, value)
}

function syncDocumentMetadata({ title, description, url, image }) {
  document.title = title
  setMeta('meta[name="description"]', 'content', description)
  setMeta('meta[property="og:title"]', 'content', title)
  setMeta('meta[property="og:description"]', 'content', description)
  setMeta('meta[property="og:url"]', 'content', url)
  setMeta('meta[property="og:image"]', 'content', image)
  setMeta('meta[name="twitter:title"]', 'content', title)
  setMeta('meta[name="twitter:description"]', 'content', description)
  setMeta('meta[name="twitter:image"]', 'content', image)
  let canonical = document.head.querySelector('link[rel="canonical"]')
  if (!canonical) {
    canonical = document.createElement('link')
    canonical.rel = 'canonical'
    document.head.appendChild(canonical)
  }
  canonical.href = url
}

const BOOT_KEY = 'stato-os-booted'

function hasBooted() {
  try { return sessionStorage.getItem(BOOT_KEY) === '1' } catch { return false }
}

function OSExperience() {
  const { slug, appSlug } = useParams()
  // The intro plays once per visit, and never delays a link to a specific page.
  const [booted, setBooted] = useState(() => Boolean(slug || appSlug) || hasBooted())
  const { openApp, openProject } = useOSStore()
  const routedProjectRef = useRef(null)
  const finishBoot = useCallback(() => setBooted(true), [])
  const pageTitle = (slug && projectBySlug.get(slug)?.title) || (appSlug && appByRoute.get(appSlug)?.title)

  useEffect(() => {
    if (!booted) return
    try { sessionStorage.setItem(BOOT_KEY, '1') } catch { /* storage can be blocked */ }
  }, [booted])

  useEffect(() => {
    const project = slug ? projectBySlug.get(slug) : null
    const app = appSlug ? appByRoute.get(appSlug) : null
    syncDocumentMetadata(getRouteMeta({ project, app }))
    if (!booted) return
    if (project) openProject(project.id)
    if (app) openApp(app.id, { syncRoute: false })
    routedProjectRef.current = project?.id || null
  }, [appSlug, booted, openApp, openProject, slug])

  if (appSlug && !appByRoute.has(appSlug)) return <Navigate to="/" replace />

  return (
    <>
      {pageTitle && <header className="sr-only" aria-label="Page"><h1>{`Avraham Stato, ${pageTitle}`}</h1></header>}
      <Desktop ready={booted} />
      {!booted && <BootScreen onComplete={finishBoot} />}
    </>
  )
}

function RoutedOSProvider({ children }) {
  const navigate = useNavigate()
  const location = useLocation()
  // Static hosting may add a trailing slash; the store compares exact routes.
  const pathname = location.pathname.replace(/\/+$/, '') || '/'
  return <OSProvider navigate={navigate} pathname={pathname}>{children}</OSProvider>
}

function App() {
  return (
    <BrowserRouter basename={routerBase} future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <RoutedOSProvider>
        <Routes>
          <Route path="/" element={<OSExperience />} />
          <Route path="/projects/:slug" element={<OSExperience />} />
          <Route path="/:appSlug" element={<OSExperience />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </RoutedOSProvider>
    </BrowserRouter>
  )
}

export default App
