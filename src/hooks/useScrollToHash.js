import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

// Sempre que a rota muda:
// - se houver #hash (ex: vindo de /docs para /#pricing), faz scroll até lá
// - caso contrário, volta ao topo da página nova
export function useScrollToHash() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (hash) {
      // Pequeno timeout para garantir que a secção já está montada/pintada
      const id = hash.replace('#', '')
      const timer = setTimeout(() => {
        const el = document.getElementById(id)
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }, 60)
      return () => clearTimeout(timer)
    }

    window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
  }, [pathname, hash])
}
