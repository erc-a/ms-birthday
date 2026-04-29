# Birthday Experience (Mobile-first)

Premium, mobile-first “iOS onboarding” style birthday experience built with React + Vite, Tailwind CSS, and Framer Motion.

## Run

```bash
npm install
npm run dev
```

## Customize

- Edit copy, name, location, and time in [src/content.ts](src/content.ts).
- Replace placeholder images (or change `photoSrc` in [src/content.ts](src/content.ts)):
  - `public/photos/gratitude.svg`
  - `public/photos/memory-1.svg`, `public/photos/memory-2.svg`, `public/photos/memory-3.svg`
- Add a song per slide:
  - Put files in `public/audio/` (for example `public/audio/gratitude.mp3`).
  - Set `musicSrc` for each section in [src/content.ts](src/content.ts), for example:
    - `CONTENT.gratitude.musicSrc = '/audio/gratitude.mp3'`
    - `CONTENT.stats.musicSrc = '/audio/stats.mp3'`
    - ...and so on.

## Build

```bash
npm run build
npm run preview
```
