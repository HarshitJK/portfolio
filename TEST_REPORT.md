# Holmes Protocol portfolio test report

Date: 2026-12-22

## Browser evidence

The existing Vite site was opened with Playwright MCP before changing the UI. Both live Three.js masks were visible and the two original desktop views were captured. After integration, each theme was exercised at desktop, tablet and mobile widths.

### Before and after

| Theme | Before (1440 × 900) | After (1440 × 900) |
|---|---|---|
| Software development | [Original hero](screenshots/before-sd.png) | [Updated hero](screenshots/after-sd-desktop.png) |
| Cybersecurity | [Original hero](screenshots/before-cyber.png) | [Updated hero](screenshots/after-cyber-desktop.png) |

![Software development hero](screenshots/after-sd-desktop.png)

![Cybersecurity hero](screenshots/after-cyber-desktop.png)

Additional screenshots

| View | Software development | Cybersecurity |
|---|---|---|
| Mobile, 390 × 844 | [SD](screenshots/after-sd-390.png) | [CYBER](screenshots/after-cyber-390.png) |
| Tablet, 768 × 900 | [SD](screenshots/after-sd-768.png) | [CYBER](screenshots/after-cyber-768.png) |
| Project search/filter layout | [SD](screenshots/projects-sd-desktop.png) | [CYBER](screenshots/projects-cyber-desktop.png) |
| Skills scene and logo loop | [SD](screenshots/skills-sd.png) | [CYBER](screenshots/skills-cyber.png) |
| Credential cards | [SD](screenshots/credentials-sd.png) | [CYBER](screenshots/credentials-cyber.png) |

[Mid-transition capture](screenshots/pixel-switch.png) shows the pixel dissolve and simultaneous title decoding.

Additional interaction screenshots

- [Project detail modal](screenshots/project-modal.png)
- [Command palette](screenshots/command-palette.png)
- [Compact recruiter view](screenshots/recruiter.png)

## Playwright MCP checks

| Check | Result |
|---|---|
| Both modes at 320, 390, 768, 820, 1050 and 1440 CSS px | Passed, zero document or checked-container horizontal overflow on final sweep |
| Navigation and responsive menu at 390, 768 and 1440 px | Passed |
| Project text search, Python filter, reset and empty state in each mode | Passed |
| Project modal opening and Escape dismissal | Passed |
| Ctrl+K, Tab completion, command execution and arrow-key history | Passed |
| Interactive skills selection and experience timeline | Passed |
| Recruiter mode | Passed, six SD and three CYBER project disclosures expanded |
| JavaScript page errors and HTTP status 400+ during responsive interaction sequence | Zero |

The first development pass found a duplicate React key across theme-dependent sections. Unique component keys resolved duplicate sections and console errors. The responsive sweep also found 4px of overflow from the rotated timeline icon, corrected with spacing. A fresh sweep of all twelve viewport/theme combinations passed.

The subsequent production check scrolled the IGU Sentinel card into view and detected 7px of document overflow at 1050px when Electric Border mounted. Its drawing surface is now clipped to the card, with the electric path inset by 4px. The final live-canvas check succeeded at 1050 and 1440px with zero document, section, wrapper or card overflow. The WebGL test harness includes a regression assertion at 1050px.

All ten React Bits preview panels and their respective Code panels were opened through Playwright after waiting for their lazy-loaded content. Pointer interaction and the refresh animation control, where present, were exercised. The official TypeScript + Tailwind source files and upstream license were fetched directly through Playwright's HTTP request context.

## Performance

Desktop Chromium, 1440 × 900, approximate requestAnimationFrame timing sampled at the hero after switching themes. Measurements are local frame cadence observations rather than a benchmark on physical mobile hardware.

| Mode | Original average frame interval | Integrated average frame interval |
|---|---:|---:|
| SD | 17.50 ms | 16.60 ms |
| CYBER | 17.47 ms | 16.84 ms |

The original hero displayed one canvas. The integrated hero displayed three in SD (mask, pixel overlay, Aurora) and two in CYBER (mask and pixel overlay). The additional expensive effects are lazy chunks and use visibility, reduced-motion, pointer and viewport gates. Existing Three.js Clock deprecation warnings appeared in Chromium and do not prevent rendering.

## Production validation

Validation used the production preview at `http://127.0.0.1:4173/` and the README's Playwright harness with Playwright 1.62.1 and installed Chrome.

| Command | Result |
|---|---|
| `npm run check` | Passed |
| `npm run lint` | Passed |
| `npm run build` | Passed, with the existing Three.js engine chunk size warning |
| `npm test` | Passed at 1440, 390, 320, 768, 820 and 1050 px, with no page/console errors or bad responses |
| `WEBGL=1 npm test` | Passed at 1200 and 390 px using software WebGL, both reveal directions, touch, restoration and skills scenes |

The browser harness also verifies theme persistence, mobile navigation, skill selection, existing project disclosures, recruiter view, terminal commands, resume preview images and byte-for-byte PDF downloads. It now also checks project search, technology filtering, detail modal dismissal and command completion.

Production MCP checks confirmed both expected PDF filenames, zero unexpected cumulative layout shift during the sampled hero load/switch sequence, and no page errors or HTTP 400+ responses. Reduced-motion emulation confirmed full static heading text, a static logo list, and no pixel-transition or decorative GPU canvases.

Keyboard checks confirmed the skip link receives initial focus, the command palette completes a partial command on Tab and then advances focus to Run, Escape dismisses dialogs, and the SD glare-wrapped CTA has a visible focus outline. The page exposes one accessible level-one heading and the six expected level-two headings in CYBER mode. Both standard and software-WebGL harnesses passed again after the Electric Border overflow and focus refinements.

Original mask lens reveal in both directions was captured and visually verified.

- [SD revealing CYBER](screenshots/reveal-sd-desktop.png)
- [CYBER revealing SD](screenshots/reveal-cyber-desktop.png)
- [SD touch reveal](screenshots/reveal-sd-touch.png) and [restored mask](screenshots/rest-sd-touch.png)
- [CYBER touch reveal](screenshots/reveal-cyber-touch.png) and [restored mask](screenshots/rest-cyber-touch.png)
- [Network skills scene](screenshots/webgl-network.png) and [reactor skills scene](screenshots/webgl-reactor.png)

The optional Playwright install initially upgraded transitive Motion packages, causing type-check errors in the existing Framer Motion API. The dependency versions from the original lockfile were restored locally (`motion-dom@12.34.3`, `motion-utils@12.29.2`). The project manifest and lockfile are unchanged.
