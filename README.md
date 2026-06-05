# Clarion.com — Frontend Internship Assignment

Pixel-accurate React implementation of the [Figma design](https://www.figma.com/design/0K35IOZ4Qwqur0b9o2PXlN/Assignment?node-id=0-1).

## Tech stack

- **React 19** with **Vite**
- Plain CSS (component-scoped styles, design tokens)
- No UI libraries (MUI, Bootstrap, etc.)

## Sections implemented

1. Navigation bar (logo, links, mobile menu)
2. Hero (headline with pink highlight, avatar cluster, decorations)
3. “Tomorrow should be better than today” content block
4. “See how we can help you progress” content block
5. “What we can offer you!” (news list + accordion)
6. Customer testimonials
7. Newsletter + footer (mint green section)

## Responsive breakpoints

- **Desktop:** 1024px+
- **Tablet:** 768px–1023px
- **Mobile:** 320px–767px

## Run locally

```bash
cd assignment-app
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

## Build

```bash
npm run build
npm run preview
```

## Deploy to Vercel

1. Push this folder to a **public GitHub** repository.
2. Go to [vercel.com](https://vercel.com) → **Add New Project** → import the repo.
3. Set **Root Directory** to `assignment-app` (if the repo root is `Intershala`).
4. Framework preset: **Vite** — build command `npm run build`, output `dist`.
5. Deploy and copy the live URL for your submission.

Or use the CLI (after `npm i -g vercel`):

```bash
cd assignment-app
vercel
```

## Project structure

```
src/
├── components/     # Navbar, Button, Hero, sections, Footer
├── pages/          # LandingPage.jsx
├── styles/         # variables.css, global.css
├── App.jsx
└── main.jsx
```
