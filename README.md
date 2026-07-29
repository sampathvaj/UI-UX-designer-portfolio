# Sampath Kumar — Portfolio

Vite + React + TypeScript + Tailwind CSS + Framer Motion.

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build into dist/
npm run preview  # preview the production build
```

## Deploy

Netlify or Vercel both work with zero config. Build command `npm run build`, publish directory `dist`.

## Where things live

```
public/
  images/            wave-body.png + wave-arm.png (hero, two-layer wave),
                     portrait-wave.png (about), cartoon-desk.png (experience),
                     p1-a…p3-c.png (projects)
  Vallampati_Sampath_Kumar_Resume.pdf
src/
  App.tsx            section order
  index.css          global reset, Kanit, .hero-heading gradient
  components/
    FadeIn.tsx           scroll-triggered fade wrapper
    Magnet.tsx           mouse-following magnetic effect (hero portrait)
    AnimatedText.tsx     character-by-character scroll reveal
    ContactButton.tsx    gradient pill — mailto link
    BrowserFrame.tsx     browser-chrome mockup wrapper for project images
    Ornaments.tsx        orbit badge, dot grids, icon chips, ellipse orbit,
                         scroll cue, dashed arc, and the floating UI mocks
    Eyebrow.tsx          numbered section label used above headings
    Float.tsx            gentle floating animation wrapper
    Decor.tsx            animated SVG shapes used in the About section
  sections/
    HeroSection.tsx
    AboutSection.tsx
    ServicesSection.tsx
    ProjectsSection.tsx
    ExperienceSection.tsx
    FooterSection.tsx
```

## Common edits

**Swap a project image** — replace the file in `public/images/` keeping the same name. Each card has `hero` (large, right side, shown whole) plus `detailTop` and `detailBottom` (left column, cropped to a band from the top). All three render inside a browser frame.

**Add the cartoon artwork** — drop files into `public/images/` and extend the `CARTOONS` array in `src/sections/FooterSection.tsx`. `cartoon-1.png` is currently a crop of the hero portrait standing in until the real artwork arrives. The four animated shapes in the About section live in `DECOR` inside `src/sections/AboutSection.tsx` and can be swapped for images the same way.

**Edit project details** — the `PROJECTS` array at the top of `src/sections/ProjectsSection.tsx`.

**Edit services** — the `SERVICES` array in `src/sections/ServicesSection.tsx`.

**Change contact details** — email lives in `src/components/ContactButton.tsx` and `src/sections/FooterSection.tsx`; phone, LinkedIn, and the résumé link are all in the `CARDS` array at the top of `FooterSection.tsx`.

**Resize the hero headline** — `text-[8.6vw]` in `HeroSection.tsx`. 8.73vw is the maximum that keeps "Hi, i'm sampath kumar" on one line in Kanit Black; past that it clips.

## The hero wave

The waving figure is split into two layers that sit exactly on top of each other:

- `wave-body.png` — everything except the raised forearm, plus a short stub of sleeve left in place at the elbow
- `wave-arm.png` — the raised forearm and hand, cut along the line where they separate from the torso

The arm carries `.wave-hand`, which rotates it about `transform-origin: 7.43% 57.78%` — the elbow. The `hand-wave` keyframes swing it between -10° and +7° four times, then rest, on a 7s loop. The overlap stub in the body layer is what stops a gap opening at the joint at the extremes. `.wave-figure` adds a slow vertical breathe to the whole figure. Both stop under `prefers-reduced-motion`.

If you swap the artwork, the layers must share one canvas size and the pivot percentages need recalculating.

## Pinned stack

The three project cards are sticky siblings inside one container in `ProjectsSection.tsx`. Each pins at `calc(var(--stack-top) + index * 28px)` and scales down to `1 - (total - 1 - index) * 0.04`, so earlier cards sink back as later ones ride over them. `--stack-top` is set on the section (`4.5rem`, `6.5rem` from `md` up). The `mb-[40vh]` on each card is the scroll distance between them — raise it for a slower stack, lower it for a faster one. The `h-[55vh]` spacer after the last card is what keeps all three pinned together at the end: sticky ranges are clamped to the container's **content** box, so padding-bottom does nothing here — it has to be a real element.

## Decorative ornaments

Everything in `Ornaments.tsx` is pure SVG and CSS — no image assets. The About section uses `OrbitBadge`, two `DotGrid`s, `EllipseOrbit`, two `IconChip`s, and `ScrollCue`. The Experience section uses `DashedArc` plus `MockBrowser`, `MockList`, and `MockPhone` floating around the desk illustration.

All of them are hidden below `sm` or `lg` so they never crowd the content on small screens. If you wrap one in `Float`, put the absolute positioning on a wrapper div *outside* `Float` — a transformed element becomes the containing block for absolute children and the position will otherwise resolve against the wrong box.

The desk illustration in Experience is `position: sticky` with `top: 50vh` and `-translate-y-1/2`, which parks it at the vertical centre of the viewport while the timeline scrolls past. Note that **an ancestor with `overflow: hidden` silently disables sticky** — that section deliberately has no `overflow-hidden` for this reason.

The signature uses Sacramento, loaded alongside Kanit in `index.html` and applied via the `.signature` class.

## Notes

- Colours: `#0C0C0C` background, `#D7E2EA` text, gradient headings via the `.hero-heading` class.
- `prefers-reduced-motion` is respected — the magnet effect and all transitions are disabled for users who ask for it.
- Focus outlines are visible for keyboard navigation.
- Framer Motion writes an inline `transform`, so Tailwind translate utilities (`-translate-x-1/2`) are silently overridden on any `FadeIn` element. Centre with flexbox instead.
