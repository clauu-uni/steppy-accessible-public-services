# 03 — The six accessibility profiles

Steppy adapts the page to the person, not the other way round. Each profile is a combination of visual tokens (CSS custom properties) and behaviour flags. Profiles can be combined, and every change is reversible in one click.

## 1. Autism / Calm mode

| Aspect | Change |
|---|---|
| Motion | All transitions and animations removed (`prefers-reduced-motion` respected even when the OS does not set it) |
| Colour | Softer palette, reduced saturation of secondary elements |
| Density | Banners, carousels, cookie walls, "related links" and secondary widgets hidden |
| Language | Direct labels ("Continue", "Choose your service"), no idioms or figurative copy |
| Predictability | One action visible at a time; no auto-advancing content |

Why it matters: autistic users report cognitive overload and anxiety from unexpected movement, pop-ups and ambiguous instructions. Removing noise is more useful than enlarging fonts.

## 2. Dyslexia-friendly

| Aspect | Change |
|---|---|
| Spacing | Increased letter, word and line spacing |
| Alignment | Left-aligned text, no justified blocks |
| Typography | Sans-serif, no italics, no all-caps, no underlines for emphasis |
| Background | Warm cream instead of pure white (reduces glare) |
| Line length | Shorter measure (~65 characters) |

Why it matters: around 10% of the population shows some dyslexic traits. Spacing and alignment changes measurably improve reading speed and comprehension.

## 3. Low vision (200%)

| Aspect | Change |
|---|---|
| Size | Text and controls at 200% without loss of content |
| Contrast | WCAG 2.2 AA minimum, AAA where the palette allows |
| Layout | Single linear column, no side-by-side fields |
| Focus | Strong visible outline, never removed |
| Zoom | Layout survives browser zoom and reflow (320 px width) |

Why it matters: low vision is the most common accessibility need among older adults, and reflow at 200% is a legal requirement in the EU Web Accessibility Directive.

## 4. Motor / keyboard

| Aspect | Change |
|---|---|
| Targets | Minimum 44×44 px, ideally 56 px |
| Spacing | Wide gaps between interactive elements to prevent mis-clicks |
| Focus | Bold focus ring, logical tab order, skip links |
| Timeouts | Session timer paused or extended automatically |
| Input | No drag-only or hover-only interactions |

Why it matters: tremor, arthritis and one-handed use are common; small targets and timed forms are the main cause of abandonment.

## 5. Deaf / captions

| Aspect | Change |
|---|---|
| Structure | Clear visual headings and step markers so progress does not depend on audio |
| Captions | Live captions for any spoken guidance |
| Contact | Written chat instead of "call this number" |
| Alerts | Visual, not sound-only |

Why it matters: public services often rely on phone calls and audio alerts; deaf users are excluded from confirmation and reminder flows.

## 6. Screen reader

| Aspect | Change |
|---|---|
| Semantics | Landmarks, headings hierarchy, labelled form fields |
| Reading order | DOM order matches visual order; decorative elements hidden |
| Announcements | Step changes and errors announced politely (`aria-live`) |
| Speech | Read-aloud available with adjustable rate |

Why it matters: a screen reader can only describe what is semantically exposed. Dense portals with div-based "buttons" are unusable.

## Combined profiles

Real people do not fit one box: an 78-year-old with macular degeneration and mild tremor needs low vision **and** motor profiles; a dyslexic migrant needs dyslexia **and** plain-language translation. The prototype lets users combine profiles and shows the active combination in the toolbar.

## Design principles behind the profiles

1. **Never remove information** — hide noise, not content; everything removed is reachable one level down.
2. **Explain the change** — the "Adapted for" label tells the user what is active.
3. **Reversible at any time** — "Change Profile" is always one click away.
4. **Respect the operating system** — browser/OS accessibility settings are the default starting point.
5. **Test with users, not only against checklists** — WCAG conformance is a floor, not a goal.

## Standards alignment (target)

Target: **WCAG 2.2 Level AA** + **WAI-ARIA patterns** + **EN 301 549** alignment (EU). Full conformance requires a manual audit (keyboard-only, screen reader, 400% zoom / 320 px reflow, non-text contrast, user testing).

| Standard / guide | How Steppy applies it | Demo status |
|---|---|---|
| WCAG 2.2 A/AA | Perceivable (contrast, text scaling, captions/alt/labels), Operable (keyboard, focus visible, no keyboard trap, skip link, enough target size in motor mode), Understandable (plain language, consistent steps, labels/errors), Robust (semantic HTML, ARIA name/role/value, status messages). | Lighthouse 100 (automated subset); manual audit pending. |
| WAI-ARIA APG | Dialog/alertdialog focus management, `role="switch"` + `aria-checked`, `aria-pressed` buttons, `aria-live` status, labelled controls. | Implemented in demo. |
| EN 301 549 / EU Web Accessibility Directive | EU-facing target for ICT/public-service accessibility; WCAG 2.2 AA mapping. | Aligned by design; formal EN 301 549 audit pending. |
| European Commission Web Guide | Public-sector web accessibility expectations and procurement context. | Aligned as reference. |
| W3C COGA | Step-by-step flow, plain language, one thing at a time, visible progress, reduce memory load, explain why data is needed. | Core product principle / implemented in prototype. |
| ISO 24495-1 Plain language | Findable, understandable, usable information; short sentences, concrete labels. | Applied to copy/guidance. |
| WebAIM Million (evidence) | Prioritises common failures: low contrast, missing labels, missing alt, poor heading/landmark structure. | Used as prioritisation evidence. |

**Reference links (evidence base):**
- [WCAG 2.2 (W3C WAI)](https://www.w3.org/WAI/standards-guidelines/wcag/)
- [WAI-ARIA Authoring Practices](https://www.w3.org/WAI/ARIA/apg/)
- [EN 301 549 (PDF)](https://www.etsi.org/deliver/etsi_en/301500_301599/301549/03.02.01_60/en_301549v030201p.pdf)
- [EU web accessibility policy / Web Accessibility Directive](https://digital-strategy.ec.europa.eu/en/policies/web-accessibility)
- [European Commission Web Guide — Accessibility](https://op.europa.eu/en/web/webguide/accessibility)
- [W3C COGA (Cognitive Accessibility Guidance)](https://www.w3.org/WAI/cognitive/)
- [GOV.UK Design System — Accessibility](https://design-system.service.gov.uk/accessibility/)
- [ISO 24495-1:2023 Plain language](https://www.iso.org/standard/78907.html)
- [WebAIM Million](https://webaim.org/projects/million/)

