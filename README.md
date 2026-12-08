# R. Saran — Personal Developer Portfolio

A modern, responsive, frontend-only developer portfolio built with **React.js**, **Vite**, **Tailwind CSS**, **Framer Motion**, **Three.js**, **Lucide React**, and **React Icons**.

## Features

- **Futuristic Dark & Light Theme** with `localStorage` persistence
- **Interactive Three.js Particle Field** & mouse-following spotlight
- **Floating Glassmorphism Navbar** with active section highlighting, mobile menu, theme switcher, and resume download
- **Cinematic Hero Section** with animated typing effect, floating tech icons, and circular gradient profile frame
- **About & Animated Counters** highlighting academic and competition milestones
- **Categorized Technical Skills** distinguishing familiar technologies from skills currently being learned
- **Education Vertical Timeline**
- **Projects Showcase & Modal** featuring the *Rural Health Clinic Immunization Management System*
- **Achievements, Certifications Gallery (with Fullscreen Modal), & Funobotz Workshops**
- **Currently Learning Roadmap**
- **Interactive Frontend Linux-Style Terminal** (`help`, `whoami`, `about`, `skills`, `projects`, `education`, `achievements`, `contact`, `github`, `clear`)
- **Validated `mailto:` Contact Form**
- **Accessibility & Performance**: Reduced-motion support, lazy-loaded images, SEO/Open Graph metadata, custom favicon, and 404 fallback

## Installation

```bash
npm install
npm run dev
```

## Customization

All personal details, social links, skills, projects, achievements, certifications, workshops, and learning roadmap items are centralized in:

- `src/data/portfolioData.js`

You can also place your own assets in:

- `public/resume.pdf` — replace with your formatted resume PDF
- `public/images/` — profile photo, project screenshots, and workshop photos
- `public/certificates/` — certificate scans

## Production Build

```bash
npm run build
npm run preview
```

## Deployment

This project is 100% static/frontend-only and can be deployed directly to:

- **Vercel**: Import repository, framework preset **Vite**, build command `npm run build`, output directory `dist`.
- **Netlify**: Build command `npm run build`, publish directory `dist`.
- **GitHub Pages**: Build `dist/` and deploy via `gh-pages` or GitHub Actions.
