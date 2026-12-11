# Clara & Julian — Wedding Invitation

An interactive, editorial wedding invitation built with React, TypeScript, Tailwind CSS, GSAP, and Three.js (`@react-three/fiber`).

## Features

- **3D Envelope & Paper-Cut Reveal**: Interactive dusty-slate envelope with a wax seal that unfolds to reveal a multi-layered 3D paper-cut invitation card.
- **Editorial Invitation Sections**: Hero portrait, live countdown timer, scrubbed letter-by-letter visitor note, ceremony & reception timeline with scroll-driven progress line, photo gallery, and WhatsApp RSVP form.
- **Ambient Audio & 3D Botanical Overlay**: Toggleable background music player and subtle non-blocking 3D botanical particles.

## Tech Stack

- React 19 + TypeScript
- Vite 8 + Tailwind CSS v4
- Three.js + `@react-three/fiber` + `@react-three/drei`
- GSAP + `@gsap/react` (`ScrollTrigger`)
- Oxlint

## Getting Started

```bash
npm install
npm run dev
```

### Scripts

- `npm run dev` — Start the Vite development server
- `npm run build` — Run TypeScript project build (`tsc -b`) and Vite production bundle
- `npm run lint` — Run Oxlint across the project
- `npm run preview` — Preview the production build locally

## Customization

Edit `src/data/weddingData.ts` to update couple names, wedding date, venue details, timeline milestones, gallery images, and the WhatsApp RSVP phone number (`whatsappPhone`).
