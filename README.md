# HOLMES PROTOCOL

Harshit JK’s software development and cybersecurity portfolio. This is a static React and TypeScript application built with Vite and Tailwind CSS. It requires no accounts, database, runtime secrets or hosted 3D services.

## Run locally

Use Node 22.12+ or Node 24 and npm. The workspace was tested with Node 24.16.

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite. The SD / CYBER switch stores the selected mode under `holmes` in localStorage. Blocked storage falls back to in-memory state. Use the briefcase button for a compact recruiter view. This view expands project details and turns off the live scenes. Press a key or click to complete the short entrance immediately. Reduced motion also disables the entrance, smooth scrolling, the cursor follower and continuous scene rotation.

Hover over the mask, or touch and hold on mobile. Moving away or lifting your finger closes the lens. The terminal icon opens a navigation dialog. Enter `help`, `about`, `skills`, `projects`, `experience`, `resume`, `contact`, `theme sd`, `theme cyber` or `clear`. These commands match a fixed list in the client. No input goes to a shell or remote service.

Press Ctrl+K (Cmd+K on macOS) to open the command palette. Use Tab to complete a command and arrow keys to revisit your command history. Projects can be searched and filtered by technology, and each project has a detail dialog. See [COMPONENTS.md](COMPONENTS.md) for the React Bits integrations and their source licenses.

Press Ctrl+K (Cmd+K on macOS) to open the command palette. Use Tab to complete a command and arrow keys to revisit your command history. Projects can be searched and filtered by technology, and each project has a detail dialog. See [COMPONENTS.md](COMPONENTS.md) for the React Bits integrations and their source licenses.

## Structure

- `src/data/profile.ts` holds the resume-based copy, skill examples, project details, writeups and verified profile URLs. The short writeups are original portfolio summaries of work described in the cybersecurity PDF. No project-specific URLs or external articles were supplied.
- `src/themes/useTheme.ts` owns both view settings and selects the matching PDF. Theme colors are CSS variables in `src/style.css`. Tailwind utilities handle layout alongside section-specific rules.
- `src/sections` contains the hero and content sections. `src/components` contains navigation, dialogs, shared controls, SVG lettering and the two lazy scenes. Hooks handle visibility and desktop pointer feedback. GSAP handles entrance timing. Framer Motion handles skill selection and project entrances.
- `src/models` holds byte-for-byte copies of the supplied GLBs and procedural studio lighting. Both masks measure approximately 0.24 × 0.30 × 0.25 model units and face +Z. The studio registers each by shell height and optical center before applying a shared rotation. The two scenes use one perspective camera and separate floating-point render targets. `src/shaders/lens.ts` feathers a radial screen-space blend and adds a narrow rim and local bloom.
- The hero runs on demand and reuses unchanged render targets. The skills scene mounts only while visible on fine-pointer devices with motion enabled. Its nodes and the corresponding skill rows select the same examples. Mobile rendering caps pixel density and disables multisampling. WebGL2 or floating-point target failures fall back to WebP renders of the original masks.
- `public` contains those posters, a procedural dust texture, the brand mark, a social preview, and the shareable resumes. The models and their imagery are owner-supplied material. Confirm publication rights before hosting. No third-party model downloads are needed.

## Resume privacy and updates

The original PDFs in the project root contain private contact information. They are excluded from version control and the production output. Only the reviewed derivatives in `public/resumes` belong on the site. Both retain GitHub and LinkedIn. The direct phone number, email address and personal location line were removed from the page content stream. The preview uses a rendered image of the same PDF for consistent mobile support. Open PDF and download use the PDF itself.

To rebuild these specific one-page exports, install Python with pypdf, pypdfium2 and Pillow and run `python scripts/resumes.py` from this directory. The removal coordinates depend on the supplied page layout. Reinspect any revised file before running this script. Verify the output visually and check extracted text, metadata and links before publishing. Update the text and filenames in the profile data as needed. Never copy the originals into public or upload the workspace as a static directory.

## Validation

```sh
npm run check
npm run lint
npm run build
npm run preview -- --host 127.0.0.1
```

The build includes a TypeScript check. Vite may report a large chunk for the lazy Three.js engine. It is loaded separately from the main UI. The original GLBs are already small binary exports and have no external texture requests.

The browser harness uses Playwright as an optional test dependency. In a second terminal with the preview running on port 4173, use the following commands on a fresh machine.

```sh
npm install --no-save --package-lock=false playwright@1.62.1
npx playwright install chromium
npm test
```

Set `CHROME` to an installed Chromium executable to use it instead. Set `BASE_URL` if Vite selected a different port. Run a second time with `WEBGL=1` (PowerShell example below) for the software WebGL interaction pass.

```powershell
$env:WEBGL = '1'
npm test
```

The standard pass exercises the WebGL fallback, mobile menu, section navigation, storage, project disclosures, skill selection, recruiter mode, terminal, preview images, PDF download bytes, overflow and browser errors. The WebGL pass saves screenshots under `tmp/` for visual inspection of both reveal directions, restoration, touch and the procedural scenes. Review those images when changing materials or shader code. External destinations are checked against the two supplied profile URLs without contacting third-party services.

## Deployment

1. Run the checks above and inspect `dist/`. Deploy only that folder to a static HTTPS host at the domain root. For a connected build, use `npm ci`, build command `npm run build`, and output directory `dist`. No server-side routing or environment variables are needed.
2. Set `og:image` in `index.html` to the absolute HTTPS address of `/preview.png` once the final domain is known. Regenerate the preview and both WebP posters if the mask presentation changes.
3. Serve GLBs as `model/gltf-binary`, PDFs as `application/pdf` and WebPs as `image/webp`. Enable Brotli or gzip for scripts and styles. Cache hashed `/assets/` files for one year with immutable caching. Revalidate the HTML and unversioned public files, especially the resumes.
4. On the final URL, repeat the mobile and desktop checks, including both downloads. Review the public copies and contact links with the owner before launch.

No deployment is performed by the build or test scripts.
