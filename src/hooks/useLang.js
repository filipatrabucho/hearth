import { useState, useEffect } from 'react'
import { translations } from '../i18n/translations'

// Deteta língua por browser locale primeiro (instantâneo),
// depois confirma com geolocalização por IP (Portugal → pt, resto → en).
// O utilizador pode sempre mudar manualmente — fica guardado em localStorage.

const SUPPORTED = ['pt', 'en']
const STORAGE_KEY = 'hearth_lang'

function getFromBrowser() {
  // navigator.language → "pt-PT", "pt-BR", "en-US", etc.
  const primary = (navigator.language || '').split('-')[0].toLowerCase()
  return SUPPORTED.includes(primary) ? primary : null
}

async function getFromIP() {
  try {
    // ip-api.com — gratuito, sem API key, 45 req/min
    const res = await fetch('https://ip-api.com/json/?fields=countryCode', {
      signal: AbortSignal.timeout(3000),
    })
    const data = await res.json()
    // Portugal e Brasil → pt; todo o resto → en
    const ptCountries = ['PT', 'BR', 'AO', 'MZ', 'CV', 'GW', 'ST', 'TL']
    return ptCountries.includes(data.countryCode) ? 'pt' : 'en'
  } catch {
    return null
  }
}

export function useLang() {
  const [lang, setLangState] = useState(() => {
    // 1. Preferência guardada manualmente pelo utilizador
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved && SUPPORTED.includes(saved)) return saved

    // 2. Browser locale como default imediato (antes do IP resolver)
    return getFromBrowser() || 'en'
  })

  useEffect(() => {
    // Só corre a deteção por IP se NÃO houver preferência manual guardada
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved) return

    getFromIP().then((detected) => {
      if (detected) setLangState(detected)
    })
  }, [])

  function setLang(l) {
    if (!SUPPORTED.includes(l)) return
    localStorage.setItem(STORAGE_KEY, l)
    setLangState(l)
  }

  const t = translations[lang]

  return { lang, setLang, t }
}
