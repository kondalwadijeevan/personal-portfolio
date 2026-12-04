# JEEVAN — THE SERIES

A cinematic, streaming-inspired portfolio for **Kondalwadi Jeevan** (B.Tech CSE – Data Science). Every section is an episode and every project is an Original. Built on the same stack as the reference portfolio: React 18, TypeScript, Vite 6, Tailwind CSS 4, Framer Motion 11, Lenis.

> A personal portfolio with a fictional streaming-platform look. Not affiliated with Netflix or any other streaming service; it uses none of their logos.

## Run it (VS Code terminal)

Requires **Node.js 18+**.

```bash
npm install
npm run dev        # open the URL Vite prints (usually http://localhost:5173)
```

Production build: `npm run build` then `npm run preview`. The `dist/` folder deploys as-is to Vercel, Netlify or GitHub Pages.

## Update content

All content lives in **`src/data/portfolio.ts`** (taken from the resume): `profile`, `projects`, `skillCategories`, `skillEvidence`, `seasons` (education), `achievements`, `certifications`, `introSlides`, `viewerProfiles`.

- **Resume:** replace `public/assets/Kondalwadi_Jeevan_Resume.pdf` (keep the filename, or change `profile.resume` / `profile.resumeFile`).
- **Photo:** replace `G1.png` in the project root, then run `npm run images` to rebuild the WebP portraits and the share image.
- **Contact form:** no form backend is connected, so the form opens the visitor's email app with the message pre-filled. To receive messages directly, connect a service such as Formspree or EmailJS in `src/components/FinalCTA.tsx`.

## Structure

```
index.html  package.json  vite.config.ts  tsconfig*.json  G1.png
public/assets/   portrait-480|720|1080.webp, og-image.jpg, Kondalwadi_Jeevan_Resume.pdf
public/favicon.svg
scripts/build-images.mjs
src/
  main.tsx  App.tsx  index.css
  data/portfolio.ts
  hooks/        useMedia.ts, useSmoothScroll.ts
  components/   OpeningSequence, ProfileSelector, Navbar, Hero, PlayIntro, About,
                Seasons (education), Originals + ProjectModal + Poster, Skills,
                Achievements, ResumeModal, FinalCTA, CustomCursor, fx, icons
```

## Controls

Opening: Enter / Esc skips. Play Intro: Space pauses, ← → navigate, Esc closes. Project and resume overlays: Esc closes. `prefers-reduced-motion` turns off smooth scroll, cursor, tilt, particles and grain.
