import { useEffect } from 'react'
import { Routes, Route } from 'react-router-dom'
import { useLang } from './hooks/useLang'
import { useScrollToHash } from './hooks/useScrollToHash'
import { Navbar } from './components/Navbar'
import { Footer } from './components/Sections'
import { Home } from './pages/Home'
import { Terms } from './pages/Terms'
import { Privacy } from './pages/Privacy'
import { Docs } from './pages/Docs'
import { Signup } from './pages/Signup'
import './index.css'

export default function App() {
  const { lang, setLang, t } = useLang()

  // Scroll para a âncora certa (ou topo) sempre que a rota muda
  useScrollToHash()

  // Atualiza lang no <html> para acessibilidade e SEO
  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])

  return (
    <>
      <Navbar lang={lang} setLang={setLang} t={t} />

      <Routes>
        <Route path="/" element={<Home t={t} />} />
        <Route path="/terms" element={<Terms t={t} />} />
        <Route path="/privacy" element={<Privacy t={t} />} />
        <Route path="/docs" element={<Docs t={t} />} />
        <Route path="/signup" element={<Signup t={t} />} />
      </Routes>

      <Footer t={t} />
    </>
  )
}
