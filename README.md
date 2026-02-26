# 🐾 Paws & Preferences

> Find your favourite kitty — a Tinder-style cat swiping web app.

![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-5-646CFF?logo=vite&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-green)

## ✨ Overview

Paws & Preferences presents a stack of adorable cat images (sourced from [Cataas](https://cataas.com/)) and lets users swipe right to **like** or left to **pass** — just like a dating app, but for cats.

After reviewing all cats, a summary screen shows how many were liked alongside a gallery of favourites.

**🔗 [Live Demo →](https://mharis8598.github.io/paws-and-preferences/)**

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) ≥ 18
- npm or yarn

### Installation

```bash
git clone https://github.com/mharis8598/paws-and-preferences.git
cd paws-and-preferences
npm install
```

### Development

```bash
npm run dev
```

Opens the app at `http://localhost:5173/paws-and-preferences/`.

### Production Build

```bash
npm run build
npm run preview   # preview the built output locally
```

## 🏗️ Architecture

```
src/
├── components/
│   ├── SwipeCard.jsx        # Draggable card with image, overlays & fly-away
│   ├── ActionButtons.jsx    # Like ❤️ / Nope ✕ tap buttons with touch feedback
│   ├── ProgressBar.jsx      # Animated progress indicator
│   ├── IntroScreen.jsx      # Splash / landing page
│   └── SummaryScreen.jsx    # Results grid with stats
├── hooks/
│   ├── useSwipe.js          # Custom hook: drag state, pointer events, thresholds
│   └── usePreloadImages.js  # Preloads upcoming cat images ahead of swipe
├── utils/
│   └── catGenerator.js      # Cataas URL generation & config constants
├── App.jsx                  # Phase routing (intro → swiping → summary)
├── App.css                  # All styles with CSS custom properties
└── main.jsx                 # React entry point
```

### Key Design Decisions

| Decision | Rationale |
|----------|-----------|
| **Custom `useSwipe` hook** | Encapsulates all pointer event logic, making `SwipeCard` a pure presentation component |
| **`usePreloadImages` hook** | Prefetches the next 3 images so cards are ready when swiped to — prevents placeholder flash on mobile networks |
| **Pointer Events API** | Unified mouse + touch handling without a gesture library |
| **CSS animations for fly-away** | Hardware-accelerated, no JS animation loop needed |
| **Three-card visible stack** | Creates depth illusion with `scale` + `translateY` on behind cards |
| **Cataas with cache-busting params** | Each session fetches unique random cats |

## 📱 Mobile Experience

This app is designed mobile-first with careful attention to touch devices:

- **Safe area insets** — respects notch, Dynamic Island, and home indicator on modern iPhones and Android punch-hole displays via `env(safe-area-inset-*)`
- **Touch-optimised swipe gestures** with configurable threshold and no 300ms tap delay (`touch-action: manipulation`)
- **Touch feedback** — buttons show visible active states (scale + colour shift) on press
- **Hover isolation** — hover effects only apply on devices with a pointer (`@media (hover: hover)`) to avoid sticky hover states on touch screens
- **Image preloading** — next 3 images preloaded in background so cards are ready instantly
- **Landscape blocker** — shows a friendly "rotate your phone" overlay on mobile landscape (phones only, tablets unaffected)
- **4 responsive breakpoints**: standard portrait, compact (≤680px height), very compact (≤580px, e.g. iPhone SE), narrow (≤320px, e.g. Galaxy Fold outer display), plus tablet portrait
- **iOS momentum scrolling** on the summary page via `-webkit-overflow-scrolling: touch`
- **PWA-ready** — manifest + icons for Add to Home Screen with `"orientation": "portrait"` lock
- **Keyboard support** — ← / → arrow keys for desktop accessibility

## 🚢 Deployment (GitHub Pages)

```bash
npm run deploy
```

This builds the project and pushes the `dist/` folder to the `gh-pages` branch.

> **Note:** The `base` path in `vite.config.js` must match your repository name.

## 🛠️ Built With

- **React 18** — UI components & state management
- **Vite 5** — Build tooling & dev server
- **Cataas** — Random cat image API
- **Google Fonts** — Fredoka (display) + Nunito (body)

## 📄 License

MIT
