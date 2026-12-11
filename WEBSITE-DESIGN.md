# Website Visuals, Design System & Layout Specification

> Visual architecture, layout geometry, surface tokens, typography, 3D art direction, and motion choreography for the **dAZAI** portfolio (`S:\Projects\WEBSITES\Portfolio`).

---

## 1. Aesthetic Direction — *Technical Museum Exhibit*

The interface is designed as a dark, quiet architectural exhibition space rather than a conventional card-based developer site:

- **High visual contrast with restrained ornament**: Near-black surfaces (`#080A0B`) frame warm-white typography (`#F3F4EF`) and crisp `1px` hairline structural rules (`#303937`).
- **Sharp geometry**: Zero border-radius across all containers, buttons, media frames, tags, and diagrams. Structure is defined through alignment, grid rhythm, and hairline borders instead of drop shadows or soft cards.
- **Single signature chromatic accent**: CRT green (`#B9FF69`) is reserved strictly for recessed 3D architectural seams, interactive focus outlines, active link borders, and key metric highlights. Ice blue (`#7ADFE9`) appears sparingly as secondary studio rim lighting and diagram stage markers.
- **Editorial asymmetry**: Large blocks of negative space separate copy from imagery on desktop while preserving a strict, linear reading order in the DOM for assistive technologies and narrow viewports.

---

## 2. Color & Surface System

Defined in `src/app/styles/tokens.css`:

| Token | Hex | Role |
| :--- | :--- | :--- |
| `--bg-canvas` | `#080A0B` | Primary page canvas, studio void, and scrolled navbar backdrop (`rgba(8, 10, 11, 0.94)` with `8px` backdrop blur). |
| `--bg-surface` | `#121617` | Elevated technical panels, media frames, primary button surface, metadata cards, and tech tags. |
| `--border-hairline` | `#303937` | `1px` structural grid dividers, section rules, card outlines, and unhovered link left-bars. |
| `--text-primary` | `#F3F4EF` | Warm white for display wordmark, section titles, project headings, and active links. |
| `--text-secondary` | `#ABB5AE` | Muted sage-gray for supporting copy, body paragraphs, captions, and metadata labels. |
| `--accent-crt` | `#B9FF69` | Recessed 3D joint glow, `:focus-visible` outlines, hovered/active link borders, section kickers, and primary benchmark readouts. |
| `--accent-ice` | `#7ADFE9` | Secondary studio fill/rim lighting in the 3D scene and supporting comparison bars/markers in technical diagrams. |

---

## 3. Typography & Type Scale

Only the exact weights used are loaded via `next/font/local` (`src/app/layout.tsx`) to eliminate layout shift and unused font weight overhead:

| Role | Family | Loaded Weights | Usage & Scale |
| :--- | :--- | :--- | :--- |
| **Display** (`--font-display`) | `Space Grotesk` | `500`, `700` | Hero wordmark (`clamp(4.5rem, 11vw, 10rem)`, `line-height: 0.92`, `letter-spacing: -0.04em`), hero headline (`clamp(1.375rem, 2.2vw, 1.875rem)`), section titles (`clamp(1.75rem, 3.2vw, 2.5rem)`), project headings, and role organizations. |
| **Body** (`--font-body`) | `Inter` | `400`, `500` | Supporting copy, project descriptions, narrative sections (`1rem`, `line-height: 1.6`–`1.7`). |
| **Technical / Mono** (`--font-mono`) | `IBM Plex Mono` | `400`, `500` | Navigation links (`0.875rem`), section kickers (`0.75rem`, uppercase, `0.14em` tracking), tech tags, metric labels, and captions. |

---

## 4. Layout & Responsive Grid Architecture

### Container & Gutters
- **Maximum content width**: `1280px` centered via `.container`.
- **Mobile gutters (`< 768px`)**: `20px` horizontal padding (`padding-inline: 20px`).
- **Desktop gutters (`>= 768px`)**: `32px` horizontal padding with `24px` CSS Grid column gaps.

### Section-by-Section Layout

1. **Navigation Bar (`.site-nav`)**
   - Fixed at the top (`min-height: 68px`), single-row flex layout (`brand` left, links right).
   - Transparent at the top of the home hero (`scrollY <= 24px`); transitions to solid translucent canvas (`rgba(8, 10, 11, 0.94)` + `1px` `#303937` bottom hairline) once scrolled over content, and solid by default on subpages.
   - Conditional slots: secondary links (`Contact`, `Résumé`) are omitted from layout unless their destinations are populated.

2. **Hero & Opening Stage (`.opening-stage`)**
   - **Desktop (`>= 768px`, motion enabled)**: `220vh` tall scroll track containing a `100vh` sticky viewport frame. Inside, a `12`-column grid allocates **columns 1–5** to the left-aligned semantic HTML copy (`wordmark`, `headline`, `supporting line`, `primary CTA`) and leaves **columns 6–12** open for the suspended 3D sculpture behind it.
   - **Mobile (`< 768px`) & Reduced Motion**: Sticky scroll-jacking is disabled (`height: auto`). The vertical flex layout renders the wordmark, copy, and primary CTA **above** a `16:10` framed sculpture stage (`border-top` / `border-bottom` hairlines), keeping normal touch scrolling and full reading order intact.

3. **Selected Work Section (`#work`)**
   - **Plinth handoff**: Begins immediately below the opening stage with a `1px` `#303937` top rule and subtle vertical gradient (`#0d1112` → `#080A0B`). The first featured media frame receives a subtle `#B9FF69` (`45%` opacity) top border tint where the lowered 3D plinth hands off to the page.
   - **Featured rows (`.project-row`)**: `12`-column desktop grid with generous vertical spacing (`104px` gap on desktop, `72px` on mobile). Alignment alternates across rows (`7` cols media + `4` cols copy with `1` col negative gap) using CSS `order`, while DOM order remains consistent (`media` then `text`). On mobile, rows stack vertically with full-width `16:10` media.
   - **Compact index (`.compact-grid`)**: `3`-column horizontal grid on desktop separated by `1px` vertical hairlines (`#303937`), collapsing to a single-column vertical list on mobile.

4. **About Section (`#about`)**
   - Quiet, flat `12`-column split: **columns 1–6** carry the editorial statement (`Space Grotesk`, `500`), **columns 8–12** display the role timeline (`.roles-timeline`) anchored by a `1px` vertical border whose upper `44%` fades from CRT green (`#B9FF69`) into the hairline.

5. **Case Study Detail Layout (`/work/[slug]`)**
   - Top `← Back to Work` link with a `2px` left accent border.
   - **Header (`.case-header`)**: `8`-column title + opening statement paired with a `4`-column framed metadata card (`Role`, optional `Attribution` / `Dataset`, `Stack`, `Repository` link).
   - **Artifact frame (`.case-artifact`)**: Full-width bordered exhibit container separating the visual diagram/chart from a structured `figcaption` that explicitly distinguishes diagrams and demo illustrations from live screenshots.
   - **Narrative & Metrics (`.case-body-grid`)**: `7`-column narrative flow (`Problem`, `How it works`, `What was tested or built`, optional `Contribution`) alongside a `4`-column sticky/grouped sidebar for measured benchmark panels and comparison bar readouts.

---

## 5. 3D Art Direction — *The Impossible Workshop*

Constructed procedurally in `src/components/workshop/WorkshopScene.tsx` using Three.js and `@react-three/fiber`:

- **Geometry**: Three interlocking beveled architectural slabs (`ExtrudeGeometry` with `bevelSize: 0.042`, `bevelThickness: 0.042`, `bevelSegments: 2`) staggered at distinct Z depths (`+0.48`, `0.0`, `-0.48`) and opposing tilt angles so they lock visually into a **Z-shaped fold** from the hero camera angle. The lower slab uses a hollow U-channel profile open on its left-front end so light visibly bounces inside the cavity.
- **Materials & Edge Definition**:
  - *Black ceramic outer shell*: `MeshPhysicalMaterial` (`#151a1d`, `roughness: 0.28`, `metalness: 0.18`, `clearcoat: 0.86`) paired with subtle `EdgesGeometry` bevel edge lines (`#9db4b8`, `opacity: 0.26`) so dark silhouettes hold crisp architectural definition.
  - *Brushed metal underside*: `MeshStandardMaterial` (`#2a3336`, `metalness: 0.88`, `roughness: 0.32`) driven by a procedural horizontal-streak canvas bump/roughness texture.
  - *Recessed green seams*: Thin emissive strips (`#B9FF69`, `toneMapped: false`) nested inside each joint and inside the lower open cavity.
- **Lighting & Studio Depth**:
  - Broad cool-white key (`directionalLight`, `#f2f8f9`), ice-cyan rim fill (`#7ADFE9`), and two localized `#B9FF69` point lights inside the seam and open cavity.
  - Subtle cyan-slate atmospheric mist plane behind the sculpture, dark studio floor (`#07090a`), radial contact shadow disc, and faint additive green/cyan floor bounce directly beneath the object.

---

## 6. Motion, Interaction & Fallbacks

| Moment | Behavior |
| :--- | :--- |
| **Arrival** | Semantic HTML renders immediately over the pre-rendered studio poster (`public/images/workshop-poster.png`). When WebGL initializes, the canvas cross-fades in over `900ms` (`cubic-bezier(0.22, 1, 0.36, 1)`) while the camera settles forward by `0.55` units. |
| **Idle** | Silhouette holds steady; a slow sinusoidal sweep modulates intensity along the recessed green seams; fine pointers (`pointer: fine`) apply up to `~2.75°` (`0.048 rad`) damped parallax that returns smoothly to `0°` on pointer leave. |
| **Scroll Opening** | Normalized scroll progress `p` (`0` → `1`) across `.opening-stage` drives smoothstepped keyframes: **`0%`** wide hero shot (copy fades out cleanly between `6%` and `30%`) → **`40%`** slabs align vertically/horizontally into a single glowing doorway → **`70%`** camera passes through the opening while the lower slab clears and drops → **`100%`** lowered open-cavity slab levels horizontally across the lower frame as the display plinth. Reverses smoothly on upward scroll. |
| **Work Hover / Focus** | Project images apply a restrained `scale(1.022)` crop shift (`280ms`); project links highlight their `2px` left border and text in `#B9FF69`. |
| **Performance & Fallbacks** | DPR capped at `[1, 1.5]` on desktop (`[1, 1]` mobile). `frameloop` switches to `"never"` when offscreen (`IntersectionObserver`) or when `document.visibilityState !== "visible"`. `prefers-reduced-motion: reduce`, WebGL absence, and `webglcontextlost` preserve the static studio poster with zero animation. |

---

## 7. Accessibility

- **Skip link**: Keyboard-only `.skip-link` jumps directly to `#main-content` and surfaces at top-left on `:focus-visible`.
- **Focus visibility**: Global `:focus-visible` applies a `2px solid #B9FF69` outline with `3px` offset.
- **Responsive legibility**: Fluid clamp headings, `minmax(0, 1fr)` grid tracks, and stacked mobile rows preserve zero horizontal overflow from `360px` upward and remain usable with the WebGL layer disabled.
