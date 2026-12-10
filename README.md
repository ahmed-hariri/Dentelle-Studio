# Dentelle Studio

A modern editorial dental studio website built with Next.js, React, Tailwind CSS, and Motion — designed around calm aesthetics, smooth animations, and clear patient care storytelling.

## Features

- **Editorial Landing Page** — Full-bleed hero, studio story, dental solutions, services showcase, interactive before/after transformations slider, treatment process, team grid, transparent pricing, testimonials, insurance & financing, FAQ, journal, and contact sections.
- **Multi-Page Experience** — Dedicated pages for Home (`/`), About (`/about`), Services (`/service`), Transformations (`/transformation`), Pricing (`/pricing`), Journal (`/journal` & `/journal/[slug]`), and Contact (`/contact`).
- **Fluid Motion & Smooth Scrolling** — Spring-based micro-interactions powered by Motion (`motion/react`) and smooth scrolling via Lenis.
- **Responsive Design** — Tailored layouts across mobile, tablet, and desktop viewports with warm editorial typography (`Instrument Serif`, `Instrument Sans`, and `Geist Mono`).

## Tech Stack

- **Framework:** [Next.js 16](https://nextjs.org/) (App Router)
- **UI:** [React 19](https://react.dev/), [Tailwind CSS v4](https://tailwindcss.com/), [Radix UI](https://www.radix-ui.com/), [Lucide Icons](https://lucide.dev/)
- **Animations & Scroll:** [Motion](https://motion.dev/), [Lenis](https://lenis.darkroom.engineering/)
- **State & Data:** [Zustand](https://zustand-demo.pmnd.rs/), [Axios](https://axios-http.com/)
- **Language:** [TypeScript](https://www.typescriptlang.org/)

## Project Structure

```text
dentelle-studio/
├── app/                 # Next.js App Router pages and layouts
│   ├── about/           # About & studio philosophy page
│   ├── contact/         # Appointment booking & contact page
│   ├── journal/         # Blog listing and dynamic [slug] articles
│   ├── pricing/         # Transparent pricing & clinic comparison
│   ├── service/         # Dental services & treatments
│   └── transformation/  # Patient before/after showcase
├── components/
│   ├── layout/          # Floating pill Header & editorial Footer
│   ├── providers/       # Lenis SmoothScroll provider
│   ├── sections/        # Modular page sections
│   └── ui/              # Reusable form & UI primitives
├── lib/                 # Utilities, i18n dictionary, and journal data
├── styles/              # Global Tailwind CSS styles
├── api/                 # Axios client and API helpers
├── store/               # Zustand state stores
└── types/               # Shared TypeScript definitions
```

## Getting Started

### Prerequisites

- Node.js 20+
- npm (or pnpm / yarn)

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to view the app.

### Production Build

```bash
npm run build
npm run start
```

### Linting

```bash
npm run lint
```

## License

© 2026 Dentelle Studio. All rights reserved.
