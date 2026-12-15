import { Suspense, lazy } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { Layout } from './components/layout/Layout'
import { I18nProvider } from './i18n/I18nProvider'
import { Home } from './pages/Home'
import { NotFound } from './pages/NotFound'

const page = <K extends string>(load: () => Promise<Record<K, React.ComponentType>>, name: K) =>
  lazy(() => load().then((m) => ({ default: m[name] })))

const MapPage = page(() => import('./pages/MapPage'), 'MapPage')
const SpeciesIndex = page(() => import('./pages/SpeciesIndex'), 'SpeciesIndex')
const SpeciesDetail = page(() => import('./pages/SpeciesDetail'), 'SpeciesDetail')
const Contribute = page(() => import('./pages/Contribute'), 'Contribute')
const Dashboard = page(() => import('./pages/Dashboard'), 'Dashboard')
const About = page(() => import('./pages/About'), 'About')

function PageLoading() {
  return (
    <div className="wrap grid gap-lg py-3xl" aria-busy="true" aria-label="Loading page">
      <div className="skeleton h-14 w-1/2" />
      <div className="skeleton h-6 w-2/3" />
      <div className="skeleton h-[320px] w-full" />
    </div>
  )
}

export default function App() {
  return (
    <I18nProvider>
      <BrowserRouter>
        <Suspense fallback={<PageLoading />}>
          <Routes>
            <Route element={<Layout />}>
              <Route index element={<Home />} />
              <Route path="map" element={<MapPage />} />
              <Route path="species" element={<SpeciesIndex />} />
              <Route path="species/:slug" element={<SpeciesDetail />} />
              <Route path="contribute" element={<Contribute />} />
              <Route path="dashboard" element={<Dashboard />} />
              <Route path="about" element={<About />} />
              <Route path="*" element={<NotFound />} />
            </Route>
          </Routes>
        </Suspense>
      </BrowserRouter>
    </I18nProvider>
  )
}
