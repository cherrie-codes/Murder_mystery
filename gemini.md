# Project Rules: Nocturne Casefiles (Gothic Detective Mystery Board)

## Tech Stack
- **Framework:** React (Vite) + TypeScript
- **Styling:** Tailwind CSS (strictly custom gothic palette)
- **2D Motion & Drag Physics:** `framer-motion` (spring physics, layout animations, SVG path drawing)
- **3D Interactive Evidence:** `three` + `@react-three/fiber` + `@react-three/drei` (for 3D object inspection modals)
- **Icons:** `lucide-react`

## Visual & Color System (Strict Adherence)
- **Aesthetic:** Sleek Victorian-Noir / Modern Gothic. Moody, atmospheric, tactile, and razor-sharp—never cartoonish.
- **Primary Canvas / Void Black:** `#07070A` and `#0D0E14` (deep obsidian board texture with subtle dark grain/vignette).
- **Secondary / Midnight Navy:** `#111827` and `#162038` (used for evidence cards, dossiers, drawers, and modals).
- **Accent / Blood Crimson:** `#991B1B` (deep crimson), `#DC2626` (active red string, wax seals, critical highlights), `#450A0A` (subtle crimson glow/shadow).
- **Hairline Borders & Text Highlights:** `#F8FAFC` / `#FFFFFF` used **sparingly** (1px crisp hairlines at `10%–20%` opacity, active card borders, and high-contrast serif titles). Body text should be muted silver (`#94A3B8` / `#CBD5E1`), not pure white.
- **Typography:** Pair a sharp gothic/editorial serif font (`Cinzel` or `Playfair Display` via Google Fonts) for case titles and headers with a clean monospace (`JetBrains Mono`) for dates, coordinates, and forensic metadata.

## Animation & Polish Rules
- Every interactive element must feel physical and weighted.
- **Draggable Clues:** Cards on the investigation board must lift slightly (`scale: 1.04`, deeper drop shadow, subtle crimson border glow) when grabbed, and settle with damped spring physics when dropped.
- **Red String Connections:** Strings connecting two pins must be rendered as dynamic SVG curved Bezier paths (`stroke="#DC2626"`) that sag slightly like real thread and animate smoothly (`pathLength` from `0` to `1`) when connected.
- **Atmosphere:** Include subtle ambient particles (floating dust motes) and a soft radial spotlight/vignette following the board without hurting 60fps performance.
- **No Unprompted Placeholders:** Every mystery case must have complete, solvable logic, authentic-sounding clues, and working 3D models (built procedurally with Three.js geometries/materials so no external `.glb` files fail to load).
- 