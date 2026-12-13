# Steppy

<img src="assets/hero.jpeg" alt="Steppy: a guide-compass mascot pointing the way through a City Hall appointment page, with a family looking at the laptop" width="100%" />

> **Accessible step-by-step guidance & scam protection.**
> An accessibility-first browser extension that turns complex bureaucratic portals into simple, safe, guided procedures — adapted to any accessibility need, without breaking the original website.

Built by five students from **Universitat Politècnica de València (UPV)**.

- **Demo:** https://lruicas.github.io/steppy-accessible-public-services/
- **Pitch deck:** [`pitch/Steppy_Pitch_2026.pdf`](pitch/Steppy_Pitch_2026.pdf)

---

## The problem

Public administration portals are the worst interfaces most people ever have to use: dense legal text, opaque language, endless forms, five-minute session timeouts. A mistake can cost a scholarship, a benefit, a medical appointment.

For millions of people this is not an inconvenience, it is a wall:

- **Older adults** give up, or hand their phone and passwords to a relative.
- **Neurodivergent users** (autism, ADHD, dyslexia) face overload and anxiety, and abandon the procedure.
- **People with low vision, motor or hearing disabilities** are blocked by small targets, low contrast, audio-only support.
- **Young people facing their first procedures** (scholarships, rent aid, social security) get stuck at exactly the moment they have no one to ask.

The existing answers fragment accessibility: one extension for dyslexia, another for magnification, another for screen readers, plus "reader modes" that break buttons and forms. None of them explains *what the page is asking* or *what to click next*.

---

## What Steppy does

Steppy is a **B2C browser extension** with an **interactive mascot** — a small guide compass — that accompanies the user through the procedure. Instead of scattering the product across the whole internet, Steppy follows a deliberate strategy: **narrow scope first, universal accessibility from day one.**

It unifies three complementary layers that today are sold separately:

### 1. 360° accessibility, built into the MVP
All six accessibility profiles (autism/neurodivergence, dyslexia, low vision, motor disability, deaf/hard of hearing, screen reader users) plus cognitive simplification for older adults and young people — combinable, reversible, applied in real time. Designed against **WCAG 2.2 AA**, WAI-ARIA patterns, EN 301 549 and W3C COGA guidance.

### 2. One critical scope first: bureaucracy and public administration
The MVP attacks the environment with the worst interfaces, the most opaque language and the highest emotional cost of error: electronic government sites, appointment booking, municipal registry, public health, scholarships and benefits.

### 3. Active guidance and safety
Steppy does not just "clean" the screen. It walks the user through the procedure step by step, answers real doubts in everyday language, and warns about fraudulent look-alike websites — while always leaving the final decision to the user.

---

## How the experience works

When someone opens an overloaded government portal and activates Steppy, the extension behaves as a **non-destructive visual layer** in four ways:

**1. Step-by-step simplification without breaking the site.**
It hides secondary menus, irrelevant notices and dense text blocks, and splits an endless form into clear sequential screens (e.g. *Step 1: Choose a service → Step 2: Contact details → Step 3: Confirmation*). Because the buttons and fields are still the **original ones**, certificates, sessions and submissions keep working.

**2. Personalised 360° accessibility.**
The user configures their needs once (or combines several) and Steppy adapts the portal live: contrast, typography, spacing, keyboard navigation, motion, captions, read-aloud.

**3. Contextual questions button (?).**
Next to the mascot, a button answers real doubts in natural language: *"Why do they need my ID?"*, *"Is this document mandatory?"*, *"What is the door number?"*, *"Can I skip this step?"*. Answers are grounded in the page itself and in verified official sources — to prevent blocks and mistakes, not to improvise.

**4. Preventive anti-scam shield.**
If the user opens Steppy on a suspicious site (fake medical appointments, fake official procedures), the mascot shows a calm, explicit warning and explains the risk, while keeping the user's autonomy: they can still continue if they choose. If the user doubts whether a piece of data is safe to share, the (?) button explains **why it is requested and whether it is safe on that specific site**.

---

## The six accessibility profiles

| Profile | What Steppy changes in real time |
|---|---|
| **Autism spectrum / neurodivergence** | Soft colours without harsh contrasts, direct language without jargon or idioms, short text in lists, descriptive button labels, constant visual structure. |
| **Dyslexia** | Left alignment without heavy blocks, no underlines/italics/excessive capitals, customisable background-text contrast, audio and icon support, spelling suggestions, and data reminders between steps to avoid overloading memory. |
| **Low vision** | Legible high contrast, font scalable up to 200% keeping a linear layout, information conveyed by colour + shape + text, buttons always next to their context. |
| **Physical / motor disability** | Large clickable areas, well-spaced form fields, full keyboard or voice navigation, shortcuts, early warnings before sessions expire. |
| **Deaf / hard of hearing** | Clear language, content split with visual headings, transcription/subtitles for audiovisual material, visible written support channels (no dependence on the phone). |
| **Screen reader users** | Logical linear reading order, structured HTML5 landmarks, alternative text on visual elements, full keyboard compatibility, descriptive links instead of "click here". |

---

## Who it is for

- **Young people** facing complex procedures for the first time — university scholarships, rent aid, social security, municipal registration — with particular impact on neurodivergent young people (ADHD, ASD, dyslexia) who experience anxiety or drop out when portals are saturated.
- **Older adults** with lower digital literacy who lose autonomy as public services become digital by default, and who are the main target of online procedure scams.
- **People with sensory or motor disabilities** who are excluded today when administrations do not meet accessibility standards.

---

## Business model (B2C)

Universal access first; a fair paid tier for the people who want more.

<table>
  <thead>
    <tr>
      <th align="left"></th>
      <th align="left">Free plan — universal access guaranteed</th>
      <th align="left">Steppy Plus — €2.99–3.99 / month (or Family plan)</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td align="left">Visual simplification</td>
      <td align="center">✅</td>
      <td align="center">✅</td>
    </tr>
    <tr>
      <td align="left">6 essential accessibility settings (contrast, typography, spacing, keyboard, read-aloud)</td>
      <td align="center">✅</td>
      <td align="center">✅</td>
    </tr>
    <tr>
      <td align="left">Guided navigation in essential public procedures</td>
      <td align="center">✅</td>
      <td align="center">✅</td>
    </tr>
    <tr>
      <td align="left">Basic security alerts</td>
      <td align="center">✅</td>
      <td align="center">✅</td>
    </tr>
    <tr>
      <td align="left">Unlimited contextual (?) AI assistant</td>
      <td align="center">—</td>
      <td align="center">✅</td>
    </tr>
    <tr>
      <td align="left">Plain-language translation of long PDFs and legal texts</td>
      <td align="center">—</td>
      <td align="center">✅</td>
    </tr>
    <tr>
      <td align="left">Profile sync across devices (a child or caregiver configures Steppy remotely for an older relative)</td>
      <td align="center">—</td>
      <td align="center">✅</td>
    </tr>
    <tr>
      <td align="left">Advanced anti-scam alerts</td>
      <td align="center">—</td>
      <td align="center">✅</td>
    </tr>
  </tbody>
</table>

Nobody is excluded for economic reasons: the free tier always covers the essential procedure.

**Start-up funding (without contradicting B2C):** the MVP's development cost is low thanks to a local-first architecture, and initial funding comes from social-innovation calls, university grants and public accessibility programmes — not from selling the product B2B.

Full numbers, unit economics and budget: [`docs/05-business-plan.md`](docs/05-business-plan.md).

### Progressive scope

| Phase | Scope |
|---|---|
| **Phase 1 — MVP: bureaucracy and public administration** | Electronic government sites, appointments, scholarships, public health and the most frequent administrative procedures. Maximum user pain, 100% verified guided routes. |
| **Phase 2 — Essential services** | Banking portals, private health insurance, virtual campuses, basic utilities (electricity, water, telecoms), where the (?) button and the anti-scam shield multiply their value. |
| **Phase 3 — Universal web** | The 360° accessibility engine and the contextual assistant applied to any everyday website (travel, e-commerce, bookings), supported by verified community templates. |

---

## This repository

The demo is an **interactive prototype**: a React app that reproduces a City Hall appointment portal and the Steppy experience around it (before / after / scam simulation). It is not yet an extension injecting code into third-party sites; that is the next milestone.

- **Live demo:** https://lruicas.github.io/steppy-accessible-public-services/
- Additional prototype captures: [`assets/screenshots/`](assets/screenshots/)

### Tech stack

- **React 19 + TypeScript + Vite 8**
- **Tailwind CSS v4** for design tokens and the real accessibility classes
- **Motion** for transitions, **Lucide** for icons
- **Web Speech API** for read-aloud
- AI assistant for the (?) helper (presentation roadmap: on-device Gemini Nano with lightweight cloud fallback + RAG over verified official sources); this prototype uses a rule-based helper (no external AI call, no API key needed)
- Deployed as a static build to **GitHub Pages** via GitHub Actions

### Run locally

```bash
cd app
npm install
npm run dev      # http://localhost:3000
npm run build    # production build in app/dist
```

No API key is required.

### Repository structure

```text
.
├─ app/                      # Interactive prototype (React + Vite)
├─ assets/
│  ├─ hero.jpeg              # Main visual used in this README
│  └─ screenshots/           # Additional prototype captures
├─ docs/
│  ├─ 01-problem-and-vision.md
│  ├─ 02-architecture.md
│  ├─ 03-accessibility-profiles.md
│  ├─ 04-privacy-ethics-gdpr.md
│  ├─ 05-business-plan.md    # B2C model, pricing, unit economics
│  ├─ 06-impact-kpis.md
│  ├─ 07-competitor-analysis.md
│  └─ 08-team.md
├─ pitch/
│  └─ Steppy_Pitch_2026.pdf
└─ LICENSE
```

---

## Team

Five students from **Universitat Politècnica de València (UPV)** — interdisciplinary team (as presented):

**3 AI Students** — Browser extension, local LLM/RAG & anti-scam engine
- Miriam Domenech Gracia — [LinkedIn](https://www.linkedin.com/in/miriam-domenech-gracia-aa9925389/)
- Lara Ruiz Casado — [LinkedIn](https://www.linkedin.com/in/lara-ruiz-casado/)
- Claudia Ruiz García — [LinkedIn](https://www.linkedin.com/in/claudia-ruiz-garcia/)

**2 Biomedical Engineering Students** — Cognitive/sensory accessibility, UX ergonomics & user validation
- Nadezhda Kuznetsova — [LinkedIn](https://www.linkedin.com/in/nadezhda-kuznetsova-004361456/)
- Luis Rodríguez Sánchez — [LinkedIn](https://www.linkedin.com/in/luis-rodr%C3%ADguez-s%C3%A1nchez-b65a99392/)

**+ Open to collaborators:** Psychologists, Accessibility NGOs, Legal Experts, Social Workers & Volunteers.

---

## Standards & evidence base

Steppy's accessibility decisions are grounded in recognised standards and public evidence (concept target: **WCAG 2.2 Level AA**):

- [WCAG 2.2 (W3C WAI)](https://www.w3.org/WAI/standards-guidelines/wcag/) — web content accessibility criteria (A/AA).
- [WAI-ARIA Authoring Practices](https://www.w3.org/WAI/ARIA/apg/) — keyboard/focus patterns for dialogs, switches, menus and form controls.
- [EN 301 549](https://www.etsi.org/deliver/etsi_en/301500_301599/301549/03.02.01_60/en_301549v030201p.pdf) — EU ICT accessibility standard (public procurement / EN harmonised with WCAG).
- [EU Web Accessibility Directive / EU web accessibility policy](https://digital-strategy.ec.europa.eu/en/policies/web-accessibility) and the [European Commission Web Guide — Accessibility](https://op.europa.eu/en/web/webguide/accessibility).
- [W3C COGA (Cognitive Accessibility Guidance)](https://www.w3.org/WAI/cognitive/) — plain language, step-by-step tasks, reduced memory load, clear feedback.
- [GOV.UK Design System — Accessibility](https://design-system.service.gov.uk/accessibility/) — practical, evidence-based patterns for clear public-service forms and content.
- [ISO 24495-1:2023 Plain language](https://www.iso.org/standard/78907.html) — principles for making information findable, understandable and usable.
- [WebAIM Million](https://webaim.org/projects/million/) — annual empirical report on the most common real-world accessibility failures (contrast, missing labels, structure), used to prioritise fixes.

---

## License

Code released under the **MIT License** (see [`LICENSE`](LICENSE)). Documentation and visual assets © the Steppy team.
