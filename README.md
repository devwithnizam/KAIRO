# KAIRO — Futuristic Creative Portfolio

A high-impact, editorial-style personal portfolio for digital designer & creative developer **KAIRO**. Built with a bold crimson-and-black aesthetic, experimental typography, and cinematic scroll-driven motion — designed to feel like stepping into the future.

![Stack](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)
![Stack](https://img.shields.io/badge/TypeScript-5.8-3178C6?logo=typescript&logoColor=white)
![Stack](https://img.shields.io/badge/Vite-6-646CFF?logo=vite&logoColor=white)
![Stack](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)
![Stack](https://img.shields.io/badge/GSAP-3-88CE02?logo=greensock&logoColor=white)

---

## ✨ Features

- **Cinematic Hero** — full-viewport editorial hero with a custom character asset and interactive CTA
- **Horizontal Pinned Projects** — selected work showcased via GSAP ScrollTrigger horizontal scroll
- **Custom Dynamic Cursor** — context-aware follow cursor with variants for links, projects, drag and sound
- **Procedural Sound Engine** — zero-dependency Web Audio synth for hover, click and glitch feedback (mutable)
- **Lenis Smooth Scrolling** — buttery smooth scroll, fully synchronized with GSAP ScrollTrigger
- **Scroll Progress Hairline** — crimson progress bar tracking scroll position
- **Experiment Lab** — interactive creative playground section
- **Process, Services & Testimonials** — full editorial sections with reveal animations
- **Project & Contact Modals** — immersive detail views with navigation between projects
- **Reduced Motion Support** — respects `prefers-reduced-motion`
- **Fully Responsive** — fluid layouts across devices

## 🚀 Getting Started

### Prerequisites

- **Node.js** 18+
- npm, yarn, pnpm, or bun

### Installation

```bash
# 1. Install dependencies
npm install

# 2. Start the dev server (http://localhost:3000)
npm run dev
```

> The dev server runs on port `3000` by default (`vite --port=3000`).

### Build for production

```bash
npm run build    # outputs to dist/
npm run preview  # preview the production build
```

### Type checking

```bash
npm run lint     # tsc --noEmit
```

## 🧰 Tech Stack

| Layer      | Technology                                   |
| ---------- | -------------------------------------------- |
| Framework  | [React 19](https://react.dev) + TypeScript   |
| Build      | [Vite 6](https://vitejs.dev)                 |
| Styling    | [Tailwind CSS 4](https://tailwindcss.com)    |
| Animation  | [GSAP](https://gsap.com) + ScrollTrigger     |
| Smooth UX  | [Lenis](https://lenis.darkroom.engineering)  |
| Motion UI  | [Motion](https://motion.dev)                 |
| Icons      | [lucide-react](https://lucide.dev)           |
| Extras     | canvas-confetti, Web Audio API (procedural SFX) |

## 📁 Project Structure

```
src/
├── App.tsx                      # App shell — scroll, cursor & modal state
├── main.tsx                     # Entry point
├── index.css                    # Global styles & tokens
├── components/                  # Section + UI components
│   ├── HeroSection.tsx
│   ├── AboutSection.tsx
│   ├── ProjectsSection.tsx      # Horizontal pinned scroll
│   ├── ServicesSection.tsx
│   ├── ExperimentLab.tsx
│   ├── ProcessSection.tsx
│   ├── TestimonialsSection.tsx
│   ├── FinalCTA.tsx
│   ├── Navbar.tsx / Footer.tsx
│   ├── CustomCursor.tsx
│   └── ProjectModal.tsx / ContactModal.tsx
├── data/portfolioData.ts       # Projects, services & content
├── utils/audio.ts              # Procedural Web Audio sound engine
└── types.ts                    # Shared TypeScript types
```

## 🎨 Customization

All site content (projects, services, testimonials, process steps) lives in a single data file:

```
src/data/portfolioData.ts
```

Edit that file to swap in your own projects, copy, and imagery. Global colors and typography are defined in `src/index.css` and `index.html`.

## 📄 Environment Variables

| Variable        | Description                                   |
| --------------- | --------------------------------------------- |
| `GEMINI_API_KEY`| Gemini AI API key (server-side integrations)  |
| `APP_URL`       | URL where the app is hosted                   |

Copy `.env.example` to `.env.local` and fill in values as needed. See `.env.example` for details.

## 📄 License

This project is for personal/portfolio use. All artwork, character assets, and imagery are the property of their respective owners.