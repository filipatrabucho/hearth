# Hearth — Site de Marketing

Site de marketing do produto Hearth, construído com React + Vite.

## Setup

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # output em /dist
```

## Estrutura

```
src/
├── components/
│   ├── Navbar.jsx          # Nav fixa com toggle PT/EN e hamburger mobile
│   ├── Navbar.module.css
│   ├── Hero.jsx            # Hero com vídeo de fundo + dashboard preview
│   ├── Hero.module.css
│   ├── Sections.jsx        # Features, Pricing, Merch, CTA, Footer
│   └── Sections.module.css
├── hooks/
│   ├── useLang.js          # Deteção automática de língua (browser locale + IP)
│   └── useReveal.js        # IntersectionObserver para scroll animations
├── i18n/
│   └── translations.js     # Todas as strings PT + EN
├── App.jsx
├── main.jsx
└── index.css               # Tokens globais, reset, utilitários
```

## Deteção de Língua

O `useLang` hook funciona em 3 camadas:

1. **localStorage** — preferência manual do utilizador (tem prioridade sempre)
2. **navigator.language** — língua do browser (instantâneo, sem latência)
3. **ip-api.com** — geolocalização por IP (PT/BR/AO/MZ → pt, resto → en)

O utilizador pode sempre mudar manualmente via toggle EN/PT no navbar.

## Vídeo de Fundo

O vídeo no hero está a apontar para um vídeo de demonstração Coverr.
Para o produto final, substitui o `<source src="...">` pelo teu vídeo hospedado:

```jsx
// Hero.jsx linha ~40
<source src="/videos/hero-bg.mp4" type="video/mp4" />
```

Coloca o ficheiro em `public/videos/hero-bg.mp4`.

## Deploy (Netlify)

O `netlify.toml` já está configurado. Basta ligar o repo ao Netlify.

```
Build command: npm run build
Publish dir:   dist
```

## Adicionar Páginas Futuras

Para adicionar páginas (docs, blog, demo):
1. Instalar React Router: `npm install react-router-dom`
2. Envolver `<App>` em `<BrowserRouter>` no `main.jsx`
3. Criar `src/pages/` com os componentes de página
