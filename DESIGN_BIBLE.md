# Prince — Release Notes
# Design Bible · Source of Truth

**Status:** LOCKED  
**Concept:** CHANGELOG — career as OS release history  
**Brand object:** Prince — Release Notes  
**Accent:** Volt `#E8FF47`  
**Type:** Cabinet Grotesk · Geist · IBM Plex Mono  
**Stack:** React 19 · Vite · Tailwind v4 · GSAP (story) · Motion (UI) · Lenis  

This document is the single source of truth. Every component, token, motion, and file must comply. Do not invent parallel systems.

---

## 1. Visual Identity

### Brand philosophy
Prince — Release Notes is not a portfolio. It is a **continuous software release history of an engineer**. The visitor does not “browse sections”; they watch a system evolve from `v0.0` to `vNext`.

### Design principles
1. **One idea per viewport** — If two messages compete, cut one.
2. **Proof over claim** — Skills and tools only appear attached to shipped work.
3. **Version grammar** — Language borrows from changelogs: What’s New, Improvements, Fixes, Breaking Changes, Deprecated — never résumé clichés.
4. **Editorial silence** — Whitespace is a material. Noise is a texture, not decoration.
5. **Anti-template** — If it looks like SaaS, glass, or a desktop clone, it is wrong.
6. **Ownable** — Someone should recognize this as Prince’s without reading the name twice.

### Personality
Precise · Calm · Senior · Documentary · Slightly obsessive about craft · Warm under the engineering surface.

### Emotional goals
| Moment | Emotion |
|--------|---------|
| Boot | Anticipation — entering a system |
| Early versions | Curiosity — origin without résumé tone |
| Capability map | Clarity — systems thinking |
| Project episodes | Immersion — documentary episodes |
| Senior release | Respect — maturity earned |
| Connect | Invitation — quiet confidence |

---

## 2. Color System

Absolute palette. No rainbow. No decorative gradients.

| Token | Hex | Role |
|-------|-----|------|
| `ink` | `#0A0A0A` | Primary background |
| `paper` | `#F4F1EC` | Primary text / inverse surfaces |
| `mute` | `#8A8680` | Secondary text, meta, captions |
| `line` | `#1F1F1F` | Borders, hairlines, rules |
| `surface` | `#111111` | Elevated panels (rare) |
| `volt` | `#E8FF47` | Sole accent — focus, active version, primary CTA |
| `volt-dim` | `#C4DB2E` | Accent hover / pressed |
| `danger` | `#FF5C5C` | Errors only (forms) |
| `success` | `#E8FF47` | Prefer Volt for success; do not invent green |

### Usage rules
- Background default = `ink`. Inverse chapters (optional paper fields) ≤ 1 per experience.
- Volt ≤ ~5% of any viewport. Never a page wash. Never gradient text.
- Borders always `line`. No soft gray-on-gray chrome stacks.
- Selection = Volt at ~35% over ink; selected text = ink.

### Forbidden colors
Indigo, purple, neon cyan stacks, multi-stop gradients, glass tints, glow shadows in brand purple.

---

## 3. Typography

### Families (local only — no CDN)
| Role | Family | Files |
|------|--------|-------|
| Display | **Cabinet Grotesk** | Variable + Bold/Extrabold as needed |
| Body | **Geist** | Variable preferred |
| Mono | **IBM Plex Mono** | Regular + Medium (+ Variable if available) |

Geist Mono is **deprecated** for this identity. Replace with IBM Plex Mono (local `public/fonts/ibm-plex-mono`).

### Scale (desktop rem @ 16px root)

| Token | Size | Weight | Line-height | Tracking | Use |
|-------|------|--------|-------------|----------|-----|
| `display-xl` | clamp(4.5rem, 14vw, 9rem) | 700–800 | 0.88–0.92 | -0.04em | Boot name, version heroes |
| `display-lg` | clamp(3rem, 8vw, 5.5rem) | 700 | 0.95 | -0.035em | Chapter titles |
| `display-md` | clamp(2rem, 4vw, 3.25rem) | 700 | 1.05 | -0.03em | Episode titles |
| `title` | 1.5–1.75rem | 600–700 | 1.15 | -0.02em | Subheads |
| `body-lg` | 1.125–1.25rem | 400 | 1.6 | 0 | Lead copy |
| `body` | 1rem | 400 | 1.6 | 0 | Default |
| `body-sm` | 0.875rem | 400 | 1.5 | 0 | Secondary |
| `mono-label` | 0.6875–0.75rem | 500 | 1.4 | 0.14–0.2em | Version stamps, meta, uppercase labels |
| `mono-body` | 0.8125–0.875rem | 400 | 1.5 | 0 | Architecture lines, code-feel |

### Rules
- Chapter titles = Cabinet Grotesk only.
- Version IDs (`v4.0`, `E01`) = IBM Plex Mono, uppercase tracking.
- No gradient fills on type.
- Max ~12–14 words per display line when possible.
- Body never competes with display — mute or paper at body sizes only.

### Mobile scale
Reduce display tokens ~30–40% via the same `clamp()`; never fall below readable mono 11px.

---

## 4. Grid System

| Breakpoint | Width | Columns | Gutter | Margin |
|------------|-------|---------|--------|--------|
| Mobile | <768 | 4 | 16px | 24px |
| Tablet | 768–1023 | 8 | 24px | 32px |
| Desktop | 1024–1439 | 12 | 24px | 40px |
| Wide | ≥1440 | 12 | 32px | auto (max content) |

### Content widths
- **Rail + content:** left VersionRail 72–96px fixed; main fluid.
- **Editorial max:** 1200px.
- **Measure (text):** 60–68ch for body.
- **Full bleed:** media and capability map may span 100vw.
- **Asymmetry default:** 4/8 or 5/7 — never equal 3-card rows for featured work.

---

## 5. Spacing System

Base unit: **4px**.

| Token | Value |
|-------|-------|
| `space-1` | 4 |
| `space-2` | 8 |
| `space-3` | 12 |
| `space-4` | 16 |
| `space-5` | 24 |
| `space-6` | 32 |
| `space-7` | 48 |
| `space-8` | 64 |
| `space-9` | 80 |
| `space-10` | 120 |
| `space-11` | 160 |
| `space-12` | 200 |

### Section rhythm
- Chapter padding-block: mobile `space-9`–`space-10`, desktop `space-10`–`space-12`.
- Between display and body: `space-6`–`space-7`.
- Hairline stacks: `space-8`–`space-10` between episode blocks.

Do not invent one-off spacing. Snap to the scale.

---

## 6. Animation System

### Philosophy
Motion exists only to advance the release narrative or clarify UI state. If removing it does not hurt understanding, remove it.

### GSAP — storytelling only
**Allowed:**
- Boot sequence text choreography
- Chapter enter / version stamp pin
- Episode pin + scrub (problem → outcome)
- Media clip-path / mask reveals
- Capability map draw / link emphasis tied to scroll chapters
- Sync with Lenis via `ScrollTrigger.update`

**Forbidden in GSAP:**
- Button hover/tap
- Menu open/close
- Modal / palette / chatbot presence
- Infinite loops, spins, blobs, ping pulses

**Rules:**
- Prefer `ScrollTrigger` with `scrub` for documentary feel; hard cuts when `prefers-reduced-motion`.
- No animation longer than ~1.2s for discrete (non-scrub) story beats unless boot sequence.
- Kill all ScrollTriggers on unmount.
- One pin per chapter max unless episode requires nested pin (document in PR).

### Framer Motion — UI only
**Allowed:**
- Release Palette / Chat / Nav presence (`AnimatePresence`)
- Button hover/tap (scale ≤ 1.03 / 0.98)
- Magnetic CTA (translation ≤ 6px)
- Capability hover highlight (opacity / font-weight)
- Scroll progress rail spring

**Forbidden in Motion:**
- Scroll-pinned storytelling
- Page-level chapter cinema
- Continuous decorative loops

### Forbidden globally
Infinite rotation · floating blobs · ping badges · glass morph loops · identical fade-up on every block · parallax for decoration · autoplaying noise that distracts from type.

### Sound (optional)
- Off by default.
- One soft “release tick” on version change.
- Toggle in Release Palette; respect system reduced motion (force off).

---

## 7. Component Language

### Buttons
| Variant | Look | Use |
|---------|------|-----|
| `primary` | Volt fill, ink text, sharp or soft-rect (radius 0–999 only if pill CTAs rare) | One primary action per view |
| `secondary` | Surface + line border, paper text | Secondary |
| `ghost` | No fill, mute → paper | Tertiary |
| `magnetic` | Primary + ≤6px magnet | Hero Connect only |

Rules: max one primary per viewport. No glow shadows. No purple. Icon + label allowed; icon-only needs `aria-label`.

### Inputs
- Border `line`, bg `ink`, text `paper`, placeholder `mute`.
- Focus: border `volt`, outline Volt focus ring.
- Labels: `mono-label` above field; always `htmlFor` + `id`.
- Radius: 0 (editorial). Error text `danger`.

### Surfaces (not “cards”)
Featured work **must not** use card grids. Allowed surfaces:
- **Panel** — rare `surface` + `line` for forms / palette / chat
- **Rule stack** — hairline dividers between editorial rows
- **Media frame** — full-bleed image well with line border

Archive may use compact **index rows**, never marketing cards.

### Links
- Default: paper/mute, underline on hover via Volt 2px offset or color → Volt.
- External: `rel="noreferrer"`, visible affordance in mono if needed.
- Version rail links: mono, active = Volt.

### Headings
- Always Cabinet Grotesk.
- Precede with mono version/episode stamp when in release chapters.
- No “Word + gradient Word” patterns.

### Images
- Live in **MediaFrame**: full bleed or 12-col span, letterbox OK.
- Placeholder = ink well + mono filename/slot label — not gradient fake screenshots.
- Caption in mute mono under frame.

### Dividers
- 1px `line` hairlines.
- Optional Volt 2px underline only under active version wordmark moments.
- No ornamental double rules.

### Version stamp
```
v4.0 · SYSTEMS
E02 · SANJEEVANI
```
Mono, tracked, Volt or mute.

---

## 8. Icon System

- Library: **Lucide** only (already in project).
- Stroke: 1.5–2px. Size: 16 / 18 / 20 / 24.
- Color: mute default; Volt on active/hover; ink on Volt buttons.
- No duotone, no filled brand icons except social where needed.
- Never use icons as section decoration without label/purpose.

---

## 9. Illustration Style

- Prefer **none**. Typography and real product media carry the brand.
- If diagrams needed (architecture): 1px `line` strokes, mono labels, Volt for active node only.
- No 3D, no isometric kits, no blob mashups, no Lottie mascots.

---

## 10. Image Style

- Real product UI screenshots, device-framed sparingly (or frameless editorial crops).
- Desaturate slightly if needed to sit on ink; do not neon-grade.
- Aspect: 16:9 or 9:19.5 for mobile UI; keep consistent within an episode.
- Until assets exist: MediaFrame slots with mono `SCREENSHOT_PENDING / {project-id}`.
- Local assets only — no remote placeholder CDNs.

---

## 11. Project Presentation Rules

### Absolute bans
No card grids · no equal masonry · no “Details” dead buttons · no fake `#` links.

### Featured = Documentary Episode
Required beat order (may collapse empty beats, never reorder):

1. Episode stamp + Project Name  
2. Problem  
3. Research  
4. Architecture  
5. Implementation  
6. Challenges  
7. Screenshots (MediaFrame)  
8. Performance  
9. Outcome  
10. Lessons Learned  
11. Honest links (Live / GitHub / Private-NDA)

### Grouping
- Botrich App + Web = one episode (platform release).  
- Upadr + Admin = one episode (system release).

### Featured set (locked)
E01 Credit Genius · E02 Sanjeevani · E03 Botrich · E04 Upadr · E05 Observate  

### Archive
“Earlier builds” — compact index rows with title + one-line description + tech mono list. Snappi included. All original copy preserved.

---

## 12. Accessibility Rules

- Skip link to `#main`.
- Full keyboard: rail, palette (Ctrl/Cmd+K), chat, forms, episode controls.
- Focus visible = 2px Volt outline, 3px offset.
- `prefers-reduced-motion: reduce` → no Lenis smooth, no GSAP scrub/pin; instant chapter jumps; Motion `reducedMotion="user"`.
- Icon-only controls: `aria-label`.
- Form labels wired with `htmlFor` / `id`.
- Palette and chat: `role="dialog"`, focus trap, Escape to close.
- Color: never Volt-only meaning; pair with text/shape.
- Target sizes ≥ 44px where possible on touch.

---

## 13. Responsive Rules

- Mobile: VersionRail becomes horizontal top chip scroller or compact select in chrome — never occlude display type.
- Display type must dominate first viewport on all breakpoints.
- Episodes stack single column; media full-bleed edge-to-edge.
- Capability map: scrollable/pannable on small screens with clear focus states (not hover-only — also tap-to-pin).
- Chat and palette: full-width sheets on mobile.
- No horizontal page scroll except intentional map pan.

---

## 14. Performance Rules

Target: **Lighthouse 95+** (Performance, A11y, Best Practices; SEO as applicable).

- Code-split: Boot, Palette, Chat, heavy Episode chapters (`React.lazy`).
- GSAP/ScrollTrigger only loaded with storytelling chapters.
- Fonts: `font-display: swap`; preload display + body critical subset only.
- Images: modern formats when added; width/height; lazy below fold.
- No external runtime CDNs for fonts/textures.
- Avoid continuous `requestAnimationFrame` work beyond Lenis + active scrub.
- Bundle budget: aim main path &lt; ~200KB gzip JS after splitting (Phase 0 exceeded — Phase roadmap must split).

---

## 15. Code Architecture

```
providers/     SmoothScroll, Motion, Release (active version context)
chrome/        VersionRail, Wordmark, ProgressRelease, ReleasePalette, CommandChat
chapters/      Boot → Connect (one folder per release chapter)
episodes/      EpisodeChapter + beats subcomponents
ui/            Button, Input, MediaFrame, Rule, VersionStamp, MagneticButton
lib/           cn, motionPrefs, gsapHelpers
data/          site, versions, projects, skills, experience, about, shortcuts
hooks/         useActiveVersion, useLenis, useReducedMotion, useMagnetic
styles/        fonts.css, tokens consumed via index.css @theme
```

### Boundaries
- **GSAP** only inside `chapters/` and `episodes/` storytelling hooks.
- **Motion** only inside `ui/` and `chrome/` interactive chrome.
- **Data** is the only content source — components do not hardcode project copy.

---

## 16. Folder Structure (target)

```
portfolio/
  public/
    fonts/
      cabinet-grotesk/
      geist/
      ibm-plex-mono/
    textures/
      grain.svg
    media/
      episodes/          # screenshots per project id
    cv.pdf
    robots.txt
    sitemap.xml
  src/
    App.jsx
    main.jsx
    index.css
    styles/fonts.css
    data/
    providers/
    chrome/
    chapters/
    episodes/
    ui/
    hooks/
    lib/
    assets/              # rare; prefer public/media
```

Legacy `components/` is migrated into the above during roadmap phases — do not add new features into the old flat structure.

---

## 17. Naming Convention

| Kind | Convention | Example |
|------|------------|---------|
| Component | PascalCase | `EpisodeChapter.jsx` |
| Hook | `use` + camelCase | `useActiveVersion.js` |
| Data file | camelCase noun | `projects.js` |
| CSS token | kebab in CSS vars | `--color-volt` |
| Chapter id | version string | `v4.0` |
| Episode id | `e` + number | `e01` |
| Project id | kebab | `credit-genius` |
| Event handlers | `handle` + verb | `handleSend` |
| Booleans | `is` / `has` / `can` | `isPinned` |

No `Final`, `New`, `Temp` names in production.

---

## 18. Design Tokens (CSS `@theme`)

```css
--color-ink: #0A0A0A;
--color-paper: #F4F1EC;
--color-mute: #8A8680;
--color-line: #1F1F1F;
--color-surface: #111111;
--color-volt: #E8FF47;
--color-volt-dim: #C4DB2E;
--color-danger: #FF5C5C;

--font-display: "Cabinet Grotesk", ui-sans-serif, system-ui, sans-serif;
--font-sans: "Geist", ui-sans-serif, system-ui, sans-serif;
--font-mono: "IBM Plex Mono", ui-monospace, monospace;

--radius-none: 0;
--radius-full: 9999px; /* rare CTAs only */

--space-1: 0.25rem;
--space-2: 0.5rem;
/* … through space-12 per spacing system */

--content-max: 75rem; /* 1200px */
--rail-width: 5.5rem;
```

Tailwind utilities must reference these tokens — no raw hex in components except data visualizations (none planned).

---

## 19. Motion Tokens

| Token | Value | Use |
|-------|-------|-----|
| `ease-story` | `cubic-bezier(0.22, 1, 0.36, 1)` | GSAP defaults / story |
| `ease-ui` | same | Motion UI |
| `duration-ui-fast` | 150ms | Hover |
| `duration-ui` | 250ms | Presence |
| `duration-ui-slow` | 400ms | Palette/chat |
| `duration-boot-step` | 400–700ms | Boot lines |
| `scrub-smooth` | ScrollTrigger scrub `0.6–1.0` | Episode cinema |
| `magnet-max` | 6px | Magnetic button |
| `scale-hover` | 1.02–1.03 | Buttons |
| `scale-tap` | 0.98 | Buttons |

Reduced motion: all durations → 0 / instant; scrub → false; pin → false.

---

## 20. Scroll Behavior

- **Lenis** owns smooth scroll when motion OK; `html { scroll-behavior: auto }`.
- Scroll storytelling = GSAP ScrollTrigger pinned chapters.
- Active version updates VersionRail via IntersectionObserver or ScrollTrigger callbacks (single source in `ReleaseProvider`).
- Hash routes (`#v4`, `#e02`, `#connect`) jump via Lenis.scrollTo or instant if reduced motion.
- ProgressRelease reflects full-document release completion (0→1).
- No scroll-jacking beyond intentional episode pins.
- Chatbot and palette do **not** hide on scroll.

### Chapter map (locked)

| Version | Chapter | Content |
|---------|---------|---------|
| `v0.0` | Boot Sequence | Loader / cinematic text |
| `v1.0` | First Commit | Origin / about statements |
| `v2.0` | Mobile Runtime | Early shipping era |
| `v3.0` | Cross-Platform | Capability map (skills) |
| `v4.0` | Systems | Project documentary episodes + archive |
| `v5.0` | Senior Release | Experience as version unlocks |
| `vNext` | Shipping | Philosophy / now |
| `Connect` | Patch Notes → You | Contact |

---

# Implementation Roadmap

Build on existing Phase 0 foundations (tokens, data, Lenis, SEO). Do not regenerate concepts. Each phase ends with review gate.

---

## Phase 1 — Identity Hardening + Boot + Chrome

**Goal:** The site feels like Prince — Release Notes before content cinema lands.

### Components to build
- `BootSequence`
- `VersionRail`
- `Wordmark`
- `ProgressRelease` (replace generic progress)
- `ReleaseProvider` (active version context)
- `ReleasePalette` scaffold (Ctrl/Cmd+K open/close, empty commands OK)
- Migrate Nav into Release chrome language

### Files to create/update
- `src/providers/ReleaseProvider.jsx`
- `src/chrome/*`
- `src/chapters/BootSequence.jsx`
- `src/data/versions.js`
- `src/data/shortcuts.js`
- `public/fonts/ibm-plex-mono/*` (local)
- `src/styles/fonts.css` (swap mono to IBM Plex Mono)
- Update `App.jsx` shell order: Boot → Chrome → chapters bridge

### Dependencies
- Existing: `gsap`, `lenis`, `framer-motion`
- New: IBM Plex Mono font files only (local)

### Expected result
- Boot cinematic text → lands on brand
- Version rail visible; Volt accent only
- IBM Plex Mono live
- Palette opens with keyboard; Escape closes
- Old glass/purple still absent
- Contact/chat/CV still work

**Stop for review.**

---

## Phase 2 — Story Chapters Shell (v1 → Connect)

**Goal:** Continuous release narrative without episode cinema yet.

### Components to build
- `FirstCommit` (v1.0 About)
- `MobileRuntime` (v2.0)
- `CapabilityMap` skeleton (v3.0 structure, hover wiring stub)
- `SystemsTheater` shell (v4.0 list → episodes later)
- `SeniorRelease` (v5.0 version unlocks)
- `ShippingNext` (vNext)
- `Connect` (luxury contact rewrite; preserve FormSubmit)

### Files
- `src/chapters/*.jsx`
- `src/data/about.js` / `experience.js` remapped to version copy blocks
- Remove/migrate legacy `components/{Hero,About,...}` into chapters

### Dependencies
- None new

### Expected result
- Scroll reads as v1→Connect story
- About is visual statements
- Contact: “Let’s build something remarkable.”
- No project cards; temporary editorial episode stubs OK

**Stop for review.**

---

## Phase 3 — Capability Map (Skills Ecosystem)

**Goal:** Hover/focus tech → highlight related projects/episodes.

### Components
- `CapabilityMap` complete
- `TechNode`, `ProjectLinkHighlight`
- Data: `skills.js` technology graph → project ids

### Files
- `src/chapters/CapabilityMap.jsx`
- `src/ui/TechNode.jsx`
- Update `src/data/skills.js`

### Dependencies
- Motion for hover only

### Expected result
- No pills/percentages
- Keyboard-focusable nodes
- Clear visual graph on mobile (tap-to-pin)

**Stop for review.**

---

## Phase 4 — Documentary Episodes (Projects)

**Goal:** Immersive project storytelling — the highlight.

### Components
- `EpisodeChapter`
- Beats: `EpisodeProblem`, `EpisodeArchitecture`, `EpisodeMedia`, `EpisodeOutcome`, …
- `EarlierBuilds` archive index
- GSAP pin/scrub per episode

### Files
- `src/episodes/**`
- `src/data/projects.js` (episode beat fields; preserve all copy)
- `public/media/episodes/**` slots
- `src/hooks/useEpisodePin.js`

### Dependencies
- GSAP ScrollTrigger (already present)

### Expected result
- Five featured episodes cinematic
- Archive complete with Snappi
- Honest link states (no fake `#`)
- Reduced-motion friendly

**Stop for review.**

---

## Phase 5 — Senior Release + Polish Interactions

**Goal:** Experience as evolving software versions; handcrafted micro-interactions.

### Components
- `SeniorRelease` unlock journey complete
- `MagneticButton`
- Text/image reveal utilities for remaining chapters
- Easter eggs via Palette (subtle)
- Optional sound tick (off by default)

### Files
- `src/chapters/SeniorRelease.jsx`
- `src/ui/MagneticButton.jsx`
- `src/lib/sound.js`
- `src/data/easterEggs.js`

### Dependencies
- None required; Web Audio optional tiny tick

### Expected result
- v5.0 feels like maturity unlock notes
- Micro-interactions subtle
- Shortcuts documented in Palette

**Stop for review.**

---

## Phase 6 — Performance, A11y Audit, SEO Finish

**Goal:** Lighthouse 95+ path; production hardening.

### Work
- `React.lazy` splits: Boot, Palette, Chat, Episodes
- Font preload hints
- Image pipeline when screenshots arrive
- Focus traps audit
- JSON-LD / OG image local
- Remove dead legacy components/assets
- Bundle analysis

### Files
- `vite.config.js` manualChunks if needed
- `index.html` preload
- Delete unused `App.css`, `react.svg`, etc.

### Dependencies
- None

### Expected result
- Fast first load; storytelling code deferred
- A11y keyboard tour passes
- SEO complete

**Stop for final review / ship.**

---

## Phase dependency graph

```
Phase 1 (Boot + Chrome + Mono)
    → Phase 2 (Chapter shells)
        → Phase 3 (Capability Map)
        → Phase 4 (Episodes)     [3 and 4 can be sequential; 4 is critical path]
            → Phase 5 (Senior + micro)
                → Phase 6 (Perf / a11y / ship)
```

---

## Compliance checklist (every PR)

- [ ] Uses design tokens only (no rogue hex)
- [ ] No card grid for featured projects
- [ ] GSAP only in story; Motion only in UI
- [ ] No forbidden motion patterns
- [ ] Reduced motion respected
- [ ] Content from `data/`
- [ ] Local assets only
- [ ] Volt used sparingly
- [ ] Version grammar in copy/UI
- [ ] Matches folder/naming conventions

---

**End of Design Bible.**  
Next step after approval: begin **Phase 1** implementation only.
