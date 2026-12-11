# NEBULA — Interactive 3D Web Experience

NEBULA is a Next.js application organised around a modular 3D rendering and interaction architecture. The codebase includes a Three.js / React Three Fiber canvas, scene and rendering managers, reusable UI components, and Zustand stores for application state.

**Live application:** https://nebula-web-azure.vercel.app  
**Repository:** https://github.com/ommaurya2580-beep/NEBULA

## Technology Stack

- Next.js 16
- React 19
- TypeScript
- Three.js
- React Three Fiber
- React Three Drei
- React Three Postprocessing
- GSAP
- Lenis
- Zustand
- Tailwind CSS

## Architecture Highlights

- **Canvas layer:** `CanvasWrapper` and `NebulaCanvas` host the 3D experience.
- **World and scene systems:** camera rig, world engine and scene layers organise rendering.
- **Engine layer:** event bus, command bus, query bus, renderer manager, scene registry and system registry provide modular application infrastructure.
- **UI layer:** reusable buttons, glass panels, typography, cursor and overlay components.
- **State layer:** focused Zustand stores manage camera, audio, commerce, cursor, experience, lighting, loader, performance, scene, theme, user and world state.

## Project Structure

```text
src/
├── app/                 # Next.js app routes and global styles
├── components/
│   ├── canvas/          # 3D canvas, camera and world layers
│   └── ui/              # Reusable interface components
├── core/                # Lifecycle, dependency container and logger
├── engine/              # Event/command/query buses and render systems
├── store/               # Zustand state stores
├── ui/                  # Debug and experience UI
└── ...
```

## Run Locally

```bash
git clone https://github.com/ommaurya2580-beep/NEBULA.git
cd NEBULA
npm install
npm run dev
```

Open the local URL printed by Next.js, usually `http://localhost:3000`.

## Production Build

```bash
npm run build
npm run start
```

## Quality Checks

The repository defines a TypeScript check script:

```bash
npm run typecheck
```

Run the available checks in the current project environment before opening a pull request.

## Future Improvements

- [ ] Add screenshots and a short walkthrough of the experience.
- [ ] Document supported controls and user interactions.
- [ ] Explain performance tiers and quality settings.
- [ ] Add architecture diagrams for the render lifecycle and event flow.
- [ ] Document browser/device compatibility.

## Author

**Om Maurya** — [GitHub](https://github.com/ommaurya2580-beep)

<!-- cadence-audit:start -->
## Cadence Maintenance Notes
### Automated Review: `src/app/layout.tsx`
- **Summary:** Missing `suppressHydrationWarning` on root `html` element
- **Details:** Next.js root layouts often experience hydration mismatch warnings if browser extensions or theme scripts modify the `html` or `body` elements (such as classes or attributes injected at runtime). Adding `suppressHydrationWarning` prevents these harmless development warnings from cluttering the console.
<!-- cadence-audit:end -->
