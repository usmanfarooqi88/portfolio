import { Analytics } from '@vercel/analytics/react'
import { SpeedInsights } from '@vercel/speed-insights/react'
import { lazy, Suspense, useEffect } from 'react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'
import { Layout } from './components/layout/Layout'
import { StructuredData } from './components/StructuredData'
import { useLenis, lenisResize } from './lib/useLenis'
import { HomePage } from './pages/HomePage'

const CaseStudyPage = lazy(() =>
  import('./pages/CaseStudyPage').then((m) => ({ default: m.CaseStudyPage })),
)
const SkrewwwCaseStudy = lazy(() =>
  import('./pages/SkrewwwCaseStudy').then((m) => ({ default: m.SkrewwwCaseStudy })),
)
const SkrewwwTechnical = lazy(() =>
  import('./pages/SkrewwwTechnical').then((m) => ({ default: m.SkrewwwTechnical })),
)
const WanderlyCaseStudy = lazy(() =>
  import('./pages/WanderlyCaseStudy').then((m) => ({ default: m.WanderlyCaseStudy })),
)
const HappyTenantLandlordV3 = lazy(() =>
  import('./pages/HappyTenantLandlordV3').then((m) => ({ default: m.HappyTenantLandlordV3 })),
)
const WorkPage = lazy(() =>
  import('./pages/WorkPage').then((m) => ({ default: m.WorkPage })),
)
const AboutPage = lazy(() =>
  import('./pages/AboutPage').then((m) => ({ default: m.AboutPage })),
)
const ContactPage = lazy(() =>
  import('./pages/ContactPage').then((m) => ({ default: m.ContactPage })),
)
const NotFoundPage = lazy(() =>
  import('./pages/NotFoundPage').then((m) => ({ default: m.NotFoundPage })),
)

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
    // New page content may be taller/shorter — recalculate Lenis limit.
    requestAnimationFrame(() => {
      lenisResize()
      requestAnimationFrame(lenisResize)
    })
  }, [pathname])
  return null
}

function PageFallback() {
  return <div className="min-h-screen bg-warm-background" aria-hidden />
}

function App() {
  useLenis()
  return (
    <>
      <BrowserRouter>
        <ScrollToTop />
        <Layout>
          <Suspense fallback={<PageFallback />}>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/work" element={<WorkPage />} />
              <Route path="/work/wanderly" element={<WanderlyCaseStudy />} />
              <Route path="/case-studies/happytenant-landlord-experience" element={<HappyTenantLandlordV3 />} />
              <Route path="/case-studies/skrewww-design-system/technical" element={<SkrewwwTechnical />} />
              <Route path="/case-studies/skrewww-design-system" element={<SkrewwwCaseStudy />} />
              <Route path="/case-studies/:slug" element={<CaseStudyPage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </Suspense>
        </Layout>
      </BrowserRouter>
      <StructuredData />
      <Analytics />
      <SpeedInsights />
    </>
  )
}

export default App
