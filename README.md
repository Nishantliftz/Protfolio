# Futuristic Portfolio (React + Vite + Tailwind)

Single-page, frontend-only portfolio starter with a sleek dark UI, neon gradients, glassmorphism cards, smooth scrolling, scroll-triggered reveals, and canvas particles. Built with React, Vite, and Tailwind CSS.

## Setup

1. Install dependencies
   ```bash
   npm install
   ```
2. Run dev server
   ```bash
   npm run dev
   ```
3. Build for production
   ```bash
   npm run build && npm run preview
   ```

## Design Tokens
- Colors: `bg-dark #05060c`, `neon-cyan #39e0ff`, `neon-pink #ff67e7`, `neon-purple #7c3aed`, translucent glass `rgba(255,255,255,0.04-0.12)`
- Fonts: `Space Grotesk` for display, `Inter` for body
- Shadows: `glass` (soft inset + depth), `glow` (neon halo)
- Radius: `16px` corner radius for glass elements

## Features
- Sticky nav with active section highlight and mobile toggle
- Hero with animated gradient, particle canvas, parallax card, and stat chips
- Sections: About, Projects (tag filters, hover states, lazy images), Skills (radial indicators), Experience timeline (scroll-in), Contact form UI + social icons
- Scroll-triggered reveal animations via `IntersectionObserver`
- Smooth scrolling, GPU-friendly transforms, reduced-motion respect
- Fully client-side; contact form shows a demo alert—wire your own backend or service

## Customization
- Content: edit `src/data.js` for nav, projects, skills, experience, and social links.
- Palette: tweak CSS variables in `src/index.css` (`--neon-*`, `--panel`, `--stroke`) and Tailwind theme in `tailwind.config.js`.
- Motion: adjust durations/easing in `src/index.css` (`--transition`, `reveal`, `gradientShift`, `float`) or gate with `prefers-reduced-motion`.
- Particles: tune `density` prop in `components/Particles.jsx` for more/less dots; animations use canvas for performance.
- Imagery: replace placeholder Unsplash URLs in `src/data.js`; images are lazy-loaded by default.
- Sections: add or reorder sections by updating `navSections` in `src/data.js` and wiring new components in `App.jsx`.

## Accessibility
- Semantic sections, labelled nav, focus-visible states, keyboard-friendly filter chips and buttons.
- ARIA labels on icons and form controls; smooth scrolling respects reduced-motion preference.

Enjoy the glow! 🎉

