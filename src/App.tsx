import { lazy, Suspense, useEffect } from 'react'
import { HelmetProvider } from 'react-helmet-async'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router'
import { ConsentProvider } from '@/components/consent'
import { ROUTES } from '@/content/routes'
import Home from '@/pages/home'

const Reservar = lazy(() => import('@/pages/reservar'))
const Legal = lazy(() => import('@/pages/legal'))
const NotFound = lazy(() => import('@/pages/not-found'))

/** Al cambiar de ruta se vuelve arriba; si la URL trae #ancla, se va a ella. */
function ScrollManager() {
  const { pathname } = useLocation()
  useEffect(() => {
    const anchor = location.hash && document.getElementById(location.hash.slice(1))
    if (anchor) anchor.scrollIntoView()
    else scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname])
  return null
}

export default function App() {
  return (
    <HelmetProvider>
        <BrowserRouter>
          <ConsentProvider>
            <ScrollManager />
            <Suspense fallback={<div className="min-h-screen" />}>
              <Routes>
                <Route path={ROUTES.home} element={<Home />} />
                <Route path={ROUTES.reservar} element={<Reservar />} />
                <Route path={ROUTES.avisoLegal} element={<Legal key="a" page="avisoLegal" />} />
                <Route path={ROUTES.privacidad} element={<Legal key="p" page="privacidad" />} />
                <Route path={ROUTES.cookies} element={<Legal key="c" page="cookies" />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </Suspense>
          </ConsentProvider>
        </BrowserRouter>
    </HelmetProvider>
  )
}
