import { useEffect } from 'react'
import { BrowserRouter, Routes, Route, Navigate, Outlet, useParams } from 'react-router-dom'
import { AppProvider, Lang } from './context'
import { useSEO } from './hooks/useSEO'
import NavBar from './components/NavBar'
import Footer from './components/Footer'
import Dock from './components/Dock'
import Hero from './components/sections/Hero'
import Promotions from './components/sections/Promotions'
import BrandStrip from './components/sections/BrandStrip'
import USPs from './components/sections/USPs'
import Services from './components/sections/Services'
import Team from './components/sections/Team'
import Signature from './components/sections/Signature'
import SpaHighlight from './components/sections/SpaHighlight'
import Booking from './components/sections/Booking'
import Reviews from './components/sections/Reviews'
import Visit from './components/sections/Visit'
import ServicesPage from './pages/ServicesPage'
import TarifsPage from './pages/TarifsPage'
import ParfumeriePage from './pages/ParfumeriePage'
import ContactPage from './pages/ContactPage'
import MentionsLegalesPage from './pages/MentionsLegalesPage'

function HomePage() {
  useSEO('accueil')

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('in')
            io.unobserve(e.target)
          }
        })
      },
      { threshold: 0.12 }
    )
    document.querySelectorAll('.reveal').forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  return (
    <>
      <NavBar activePage="home" />
      <main>
        <Hero />
        <Promotions showLink />
        <BrandStrip />
        <USPs />
        <Services />
        <Team />
        <Signature />
        <SpaHighlight />
        <Booking />
        <Reviews />
        <Visit />
      </main>
      <Footer />
      <Dock />
    </>
  )
}

// Filet de sécurité : src/main.tsx remplace déjà / et les anciennes adresses par la vraie adresse avant le rendu.
function LangRedirect() {
  const savedLang = (localStorage.getItem('vd_lang') as Lang) || 'fr'
  return <Navigate to={`/${savedLang}/`} replace />
}

function LangLayout() {
  const { lang } = useParams<{ lang: string }>()
  if (lang !== 'fr' && lang !== 'nl') {
    return <Navigate to="/fr/" replace />
  }
  return (
    <AppProvider lang={lang as Lang}>
      <Outlet />
    </AppProvider>
  )
}

/** Les routes du site, sans le routeur : BrowserRouter dans le navigateur, StaticRouter au build (src/entry-server.tsx). */
export function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<LangRedirect />} />
      {/* Anciennes adresses sans langue : voir ANCIENNES_ADRESSES dans src/seo.ts */}
      <Route path="/services" element={<Navigate to="/fr/services" replace />} />
      <Route path="/tarifs" element={<Navigate to="/fr/tarifs" replace />} />
      <Route path="/contact" element={<Navigate to="/fr/contact" replace />} />
      <Route path="/mentions-legales" element={<Navigate to="/fr/mentions-legales" replace />} />
      <Route path="/:lang" element={<LangLayout />}>
        <Route index element={<HomePage />} />
        <Route path="services" element={<ServicesPage />} />
        <Route path="tarifs" element={<TarifsPage />} />
        <Route path="parfumerie" element={<ParfumeriePage />} />
        <Route path="contact" element={<ContactPage />} />
        <Route path="mentions-legales" element={<MentionsLegalesPage />} />
      </Route>
      <Route path="*" element={<Navigate to="/fr/" replace />} />
    </Routes>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  )
}
