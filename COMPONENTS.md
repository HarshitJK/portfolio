# Portfolio components

The portfolio integrates the official TypeScript + Tailwind React Bits sources under `src/components/reactbits/`. They were retrieved using Playwright from the upstream GitHub repository on 2026-12-22. The upstream main revision reported during retrieval was `eb662562d78650b5515a3101fc6ad55164a9f48c`.

## Integrations

| Component | Integration | Configuration |
|---|---|---|
| [Decrypted Text](https://reactbits.dev/text-animations/decrypted-text) | Cyber role and section headings | Sequential, view-triggered decode, emerald glyphs, original text exposed to assistive technology |
| [Shiny Text](https://reactbits.dev/text-animations/shiny-text) | Software Developer role | Gold and warm metallic highlight with a delay between sweeps |
| [Spotlight Card](https://reactbits.dev/components/spotlight-card) | Projects in both modes | Theme-colored, low-intensity directional reflection |
| [Logo Loop](https://reactbits.dev/animations/logo-loop) | Technology rail in Skills | Local SVG icons, labels, slow movement, pause on hover |
| [Pixel Transition](https://reactbits.dev/animations/pixel-transition) | Mask presentation | Controlled by the same mode state as the existing Three.js scene, dithered fading pixels, pointer-transparent overlay |
| [Aurora](https://reactbits.dev/backgrounds/aurora) | SD hero atmosphere | Crimson and muted gold, one layer, capped pixel ratio |
| [Glare Hover](https://reactbits.dev/animations/glare-hover) | SD CTA, download and PDF preview controls | Warm reflections, existing semantic controls remain keyboard-accessible |
| [Dot Grid](https://reactbits.dev/backgrounds/dot-grid) | Cyber Skills background | Sparse interactive emerald dots behind the existing skills scene |
| [Electric Border](https://reactbits.dev/animations/electric-border) | IGU Sentinel project | Low-intensity emerald electricity, independent decorative overlay |
| [Holo Card](https://reactbits.dev/components/holo-card) | Achievements and certifications | Theme foil over the existing dust texture, visible certificate and competition text remains HTML |

`Effects.tsx` adapts component settings and handles the application lifecycle. The GPU-based decorative components are lazy loaded and mounted only on visible sections when WebGL2 is available and the desktop has a fine pointer. Recruiter and reduced-motion modes use static headings, project surfaces and logo lists. Pixel Transition never receives pointer input, so the existing interactive mask lens remains available. The original models, lighting studio, lens shader and skills scenes are retained.

## Interaction additions

- Navigation tracks the active section and document progress.
- Ctrl+K or Cmd+K opens the command palette. The terminal supports prefix suggestions, Tab completion, arrow-key history and a fixed command list.
- Project search and technology filtering operate on the current theme's existing project records. The native detail disclosures and accessible modal use the same records.
- Experience entries expand on demand. Research notes include implementation workflows based on the existing project descriptions.
- Recruiter view expands project disclosures, disables live decorative scenes and presents a compact resume shortcut.

## Sources and licensing

- React Bits official source tree: [TypeScript + Tailwind](https://github.com/DavidHDev/react-bits/tree/main/src/ts-tailwind).
- The [React Bits license](https://github.com/DavidHDev/react-bits/blob/main/LICENSE.md) is MIT + Commons Clause. It permits use and modification as part of an application or website, with restrictions on redistribution of the components themselves. The original notice is preserved in `src/components/reactbits/LICENSE.md` and included in production as `react-bits-license.txt`.
- The local brand icons in `public/logos/` come from [Simple Icons](https://simpleicons.org/) via its CDN. The upstream [CC0 license](https://github.com/simple-icons/simple-icons/blob/develop/LICENSE.md) applies to the icon collection. Individual brand marks retain their respective owners' trademark rights.
- Decrypted Text uses the existing `framer-motion` dependency in place of the equivalent `motion/react` import. The remaining components use React and browser APIs. There are no new production dependencies or remote icon requests.
