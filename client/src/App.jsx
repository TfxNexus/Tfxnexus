import { Suspense, lazy } from 'react'
import { Analytics } from '@vercel/analytics/react'
import { Navigate, Routes, Route, useLocation } from 'react-router-dom'
import { Achievements } from './components/Achievements'
import { NavBar } from './components/NavBar'
import { LeftSidebar, RightSidebar } from './components/PageSidebar'
import { Footer } from './components/Footer'
import { RouteEffects } from './components/RouteEffects'
import { LoadingSpinner } from './components/LoadingSpinner'
import { ErrorBoundary } from './components/ErrorBoundary.jsx'
import { useLanguage } from './i18n/context'
import { HomePage } from './pages/HomePage'
import { CommandPalette } from './components/CommandPalette'
import { CursorGlow } from './components/CursorGlow'

const AboutPage = lazy(() => import('./pages/AboutPage').then(m => ({ default: m.AboutPage })))
const ProjectsPage = lazy(() => import('./pages/ProjectsPage').then(m => ({ default: m.ProjectsPage })))
const GamesPage = lazy(() => import('./pages/GamesPage').then(m => ({ default: m.GamesPage })))
const ProjectDetailPage = lazy(() => import('./pages/ProjectDetailPage').then(m => ({ default: m.ProjectDetailPage })))
const BlogPage = lazy(() => import('./pages/BlogPage').then(m => ({ default: m.BlogPage })))
const BlogPostPage = lazy(() => import('./pages/BlogPostPage').then(m => ({ default: m.BlogPostPage })))
const ContactPage = lazy(() => import('./pages/ContactPage').then(m => ({ default: m.ContactPage })))
const ResumePage = lazy(() => import('./pages/ResumePage').then(m => ({ default: m.ResumePage })))
const HistoryPage = lazy(() => import('./pages/HistoryPage').then(m => ({ default: m.HistoryPage })))
const NotFoundPage = lazy(() => import('./pages/NotFoundPage').then(m => ({ default: m.NotFoundPage })))

export default function App() {
  const { pathname } = useLocation()
  const { t } = useLanguage()
  const isHome = pathname === '/'
  // Home and the project pages use the full width.
  const hideSidebars = isHome || pathname.startsWith('/projects')

  return (
    <div className="min-h-screen flex flex-col isolate overflow-x-clip" style={{ background: 'var(--bg)', color: 'var(--text-primary)' }}>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:px-4 focus:py-2 font-mono-label text-xs"
        style={{ background: 'var(--accent-dev)', color: 'var(--on-accent)' }}
      >
        {t('nav.skip')}
      </a>
      <RouteEffects />
      <CursorGlow />
      <CommandPalette />
      <Achievements />
      <NavBar />
      <div className={isHome ? 'flex-1 w-full' : 'max-w-screen-2xl mx-auto px-4 sm:px-6 xl:px-8 flex-1 w-full'}>
        <div className="flex gap-6 xl:gap-8 py-0">
          {!hideSidebars && <LeftSidebar />}
          <main id="main-content" tabIndex={-1} className="flex-1 min-w-0 focus:outline-none">
            <ErrorBoundary key={pathname}>
              <Suspense fallback={<div className="min-h-screen"><LoadingSpinner /></div>}>
                <Routes>
                  <Route path="/" element={<HomePage />} />
                  <Route path="/about" element={<AboutPage />} />
                  <Route path="/projects" element={<ProjectsPage />} />
                  <Route path="/games" element={<GamesPage />} />
                  <Route path="/projects/:id" element={<ProjectDetailPage />} />
                  <Route path="/blog" element={<BlogPage />} />
                  <Route path="/contact" element={<ContactPage />} />
                  <Route path="/blog/:slug" element={<BlogPostPage />} />
                  <Route path="/resume" element={<ResumePage />} />
                  <Route path="/history" element={<HistoryPage />} />
                  <Route path="/chess" element={<Navigate to="/projects/knightfall-chess" replace />} />
                  <Route path="/deepforge" element={<Navigate to="/projects/deepforge" replace />} />
                  <Route path="*" element={<NotFoundPage />} />
                </Routes>
              </Suspense>
            </ErrorBoundary>
          </main>
          {!hideSidebars && <RightSidebar />}
        </div>
      </div>
      <Footer flush={isHome} />
      <Analytics />
    </div>
  )
}