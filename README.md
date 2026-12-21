# Nilesh Kumar Gautam — Developer Portfolio

A responsive, dark-themed developer portfolio built with React + Vite. Content is sourced from the resume at `~/Downloads/Resume_NILESH_KUMAR_GAUTAM_FULL_STACK_DEVELOPER.pdf`, with later updates (Sparxit Solution, Sep 2026) reflected in `src/data.js`. A copy of the resume PDF is served at `public/Nilesh_Kumar_Gautam_Resume.pdf` — replace it if you have an updated resume.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Build for production

```bash
npm run build
npm run preview
```

The production output is in `dist/` — ready to deploy on Netlify, Vercel, GitHub Pages, or any static host.

## Where to edit content

| File | What to change |
| --- | --- |
| `src/data.js` | Name, contact links, summary, skills, experience, projects, education |
| `src/App.jsx` | Layout, sections, icons and interactions |
| `src/styles.css` | Colors, typography, spacing, animations and responsive breakpoints |
| `public/` | Resume PDF and favicon |

## Features

- Sticky navigation with active-section highlighting and mobile menu
- Animated hero with code-window visual and floating stat cards
- About, skills, experience timeline, filterable projects, education and contact sections
- Subtle scroll-reveal animations with `prefers-reduced-motion` support
- Fully responsive layout for desktop, tablet and mobile
