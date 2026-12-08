import { Suspense, lazy, type ReactNode } from 'react'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { HelmetProvider } from 'react-helmet-async'
import { PageShell } from '@/components/layout/PageShell'
import { RouteSeo } from '@/components/seo/RouteSeo'
import { ScrollToTop } from '@/components/seo/ScrollToTop'
import { HomePage } from '@/pages/HomePage'
import { AboutPage } from '@/pages/AboutPage'
import { ProductsPage, ProductDetailPage } from '@/pages/ProductsPage'
import { ServicesPage } from '@/pages/ServicesPage'
import { ProjectsPage } from '@/pages/ProjectsPage'
import { WhyChooseUsPage } from '@/pages/WhyChooseUsPage'
import { AdminPage } from '@/pages/AdminPage'
import { ContactPage } from '@/pages/ContactPage'

const DesignSystemPage = lazy(() =>
  import('@/pages/DesignSystemPage').then((m) => ({ default: m.DesignSystemPage })),
)
const PrivacyPolicyPage = lazy(() => import('@/pages/routes/PrivacyPolicyPage'))
const DisclaimerPage = lazy(() => import('@/pages/routes/DisclaimerPage'))

function RouteFallback() {
  return (
    <div
      className="container-ae py-20 text-sm text-subtle"
      role="status"
      aria-live="polite"
    >
      Loading…
    </div>
  )
}

function Lazy({ children }: { children: ReactNode }) {
  return <Suspense fallback={<RouteFallback />}>{children}</Suspense>
}

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 60_000,
      retry: 1,
    },
  },
})

const routerBasename = import.meta.env.BASE_URL.replace(/\/$/, '') || undefined

export default function App() {
  return (
    <HelmetProvider>
      <QueryClientProvider client={queryClient}>
        <BrowserRouter basename={routerBasename}>
          <ScrollToTop />
          <RouteSeo />
          <PageShell>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route
                path="/design-system"
                element={
                  <Lazy>
                    <DesignSystemPage />
                  </Lazy>
                }
              />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/products" element={<ProductsPage />} />
              <Route path="/products/:slug" element={<ProductDetailPage />} />
              <Route path="/services" element={<ServicesPage />} />
              <Route path="/projects" element={<ProjectsPage />} />
              <Route path="/why-choose-us" element={<WhyChooseUsPage />} />
              <Route path="/admin" element={<AdminPage />} />
              <Route path="/contact" element={<ContactPage />} />
              {/* Legacy URLs from the previous positioning */}
              <Route path="/capabilities" element={<Navigate to="/services" replace />} />
              <Route path="/capabilities/:slug" element={<Navigate to="/services" replace />} />
              <Route path="/industries" element={<Navigate to="/services" replace />} />
              <Route path="/industries/:slug" element={<Navigate to="/services" replace />} />
              <Route path="/quality" element={<Navigate to="/why-choose-us" replace />} />
              <Route path="/projects/:slug" element={<Navigate to="/projects" replace />} />
              <Route path="/products/interior" element={<Navigate to="/products" replace />} />
              <Route path="/products/exterior" element={<Navigate to="/products" replace />} />
              <Route path="/products/custom" element={<Navigate to="/products" replace />} />
              <Route
                path="/privacy-policy"
                element={
                  <Lazy>
                    <PrivacyPolicyPage />
                  </Lazy>
                }
              />
              <Route
                path="/disclaimer"
                element={
                  <Lazy>
                    <DisclaimerPage />
                  </Lazy>
                }
              />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </PageShell>
        </BrowserRouter>
      </QueryClientProvider>
    </HelmetProvider>
  )
}
