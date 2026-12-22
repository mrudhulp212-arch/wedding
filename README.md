# Sarang P. & Harishma Das M. — 3D Wedding Invitation

An immersive, scroll-driven 3D wedding invitation built with **Vite + React + TypeScript**, **Three.js** (`@react-three/fiber`, `@react-three/drei`, `@react-three/postprocessing`), **GSAP + ScrollTrigger**, **Lenis**, and **Tailwind CSS**.

## Features

- **3D Sacred Rings & Mandap Halo (`src/scene/SacredRingsSculpture.tsx`)**: Intertwined antique-gold wedding bands, a faceted crown gem, filigree halo rings, and instanced golden petals with mouse parallax and slow idle rotation.
- **Scroll-Driven Camera Choreography (`src/scene/CameraRig.tsx`)**: Smoothly glides across 5 viewpoints synchronized with **Lenis** smooth scrolling and **GSAP ScrollTrigger**.
- **Soft Lighting & Postprocessing (`src/scene/PostProcessingEffects.tsx`)**: Procedural studio `Environment` lightformers, subtle `Bloom`, `DepthOfField`, and `Vignette` on desktop, capped at `dpr={[1, 2]}` for 60fps.
- **Interactive Showcase Cards (`src/components/ShowcaseCards.tsx`)**: 3D-tilting event cards for the **Marriage Reception** (Dec 29, 3:00 PM at `'Madhurima'`) and **Wedding Muhurtham** (Dec 30, 11:00 – 11:45 AM at City Auditorium, Kuthuparamba) that spotlight the 3D sculpture on hover.
- **Performance & Accessibility**:
  - Progress-tracked loading screen (`src/components/LoadingScreen.tsx`)
  - Lazy-loaded WebGL canvas (`React.lazy`) with Draco glTF decoder configuration (`src/scene/gltfConfig.ts`)
  - Simplified mobile 3D scene and automatic static fallback when WebGL is unavailable
  - Respects `prefers-reduced-motion` across 3D animations, GSAP, and Lenis
- **Calendar & Venue Integration**: Embedded Google Map, one-click Google Maps directions, `.ics` calendar invite download, and synthesized gentle waltz toggle (`src/components/WeddingMusic.tsx`).

## Project Structure

```text
src/
├── components/
│   ├── Countdown.tsx
│   ├── Header.tsx
│   ├── Icons.tsx
│   ├── LoadingScreen.tsx
│   ├── ShowcaseCards.tsx
│   └── WeddingMusic.tsx
├── data/
│   └── wedding.ts
├── hooks/
│   ├── useMediaPreferences.ts
│   └── useSmoothScroll.ts
├── scene/
│   ├── CameraRig.tsx
│   ├── PostProcessingEffects.tsx
│   ├── SacredRingsSculpture.tsx
│   ├── WeddingCanvas.tsx
│   └── gltfConfig.ts
├── sections/
│   ├── CelebrationSection.tsx
│   ├── DateBandSection.tsx
│   ├── FamiliesSection.tsx
│   ├── HeroSection.tsx
│   └── VenueFooterSection.tsx
├── types/
│   └── wedding.ts
├── App.tsx
├── index.css
└── main.tsx
```

## Setup & Development

1. Install dependencies:

```bash
npm install
```

2. Start the development server:

```bash
npm run dev
```

3. Type-check and build for production:

```bash
npx tsc --noEmit && npm run build
```
