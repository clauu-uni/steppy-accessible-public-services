# 02 — Architecture and technical design

## 1. Overview

Steppy is designed as a **thin, privacy-preserving layer between the user and any public-service website**. It does not replace the service, host user data, or act as a proxy: it runs in the browser, reads the page the user is already on, and helps them understand and complete it.

```text
┌───────────────────────────── Browser ─────────────────────────────┐
│                                                                   │
│  ┌──────────────┐   DOM/ARIA    ┌──────────────────────────────┐  │
│  │ Public site  │ ────────────► │ Steppy extension (MV3)       │  │
│  │ (official)   │               │                              │  │
│  └──────────────┘ ◄──────────── │  1. Page sensor              │  │
│          ▲        CSS/overlay   │  2. Task model               │  │
│          │                      │  3. Guide engine             │  │
│          │                      │  4. Profile engine           │  │
│          │                      │  5. Scam / domain check      │  │
│          │                      │  6. Co-navigation channel    │  │
│          │                      └───────────┬──────────────────┘  │
│          │                                  │ ephemeral session   │
└──────────┼──────────────────────────────────┼─────────────────────┘
           │                                  │
           │                       ┌──────────▼───────────┐
           │                       │ Optional helper peer │
           │                       │ (family / volunteer) │
           │                       └──────────────────────┘
```

## 2. Components

### 2.1 Page sensor
Collects the minimum needed to understand the screen:

- Semantic DOM: roles, labels, headings, form fields, buttons, landmarks, `aria-*`.
- Visible text (not hidden/offscreen content).
- Page state: URL/domain, step indicators, validation messages.
- Optional **local** screenshot used only for element localisation, discarded immediately after processing.

It never reads input values, passwords, clipboard content or cookies.

**Platform (as presented):** Chrome/Edge browser extension (Manifest V3) built with TypeScript; non-destructive CSS/DOM layer driven by ARIA roles.

**AI assistant (as presented):** hybrid AI — on-device Gemini Nano with lightweight cloud fallback. Uses RAG over verified official sources to avoid hallucinations; sensitive fields are excluded.

**Anti-scam (as presented):** verified official-domain list, Google Safe Browsing and page heuristics.

### 2.2 Task model
Each supported procedure (e.g. "book a municipal registry appointment") is described as a small **state machine**:

```ts
type TaskTemplate = {
  id: string;                 // "municipal-registry-appointment"
  locale: string;             // "es-ES"
  version: string;
  steps: Array<{
    id: string;
    intent: string;           // "select-service"
    target: TargetMatcher;    // role/label/text/regex + fallbacks
    explain: string;          // plain-language "what & why"
    requiredFields?: string[];
    next: string | 'success';
  }>;
};
```

Templates are declarative, versioned and reviewable by humans. A generic fallback template ("explain this screen, highlight the primary action") handles unsupported pages.

### 2.3 Guide engine
- Resolves the current step against the live DOM.
- Dims non-relevant regions, highlights the target, and explains the next action.
- Re-resolves on DOM mutation (public sites change without notice).
- Falls back to a **vision check** (local model or the provider's API, user-consented) only when the DOM is ambiguous.

### 2.4 Profile engine
Applies one or more accessibility profiles as CSS custom properties and behaviour flags: motion off, spacing, contrast, target size, focus outline, captions, screen-reader announcements, speech rate. Profiles are combinable and reversible at any time.

### 2.5 Scam / domain check
- Verifies the current domain against an allow-list of official public-service domains (bundled + updated).
- Flags look-alike domains, unexpected payment requests and requests for credentials outside the official flow.
- Offers a one-click "leave safely" that returns the user to the official domain.

### 2.6 Co-navigation channel *(roadmap — not in this MVP)*
- A helper joins with a short code/QR.
- The helper sees a **rendered snapshot of the guide state**, never the live page with the user's data, never input values.
- Typing, clicking and credentials stay with the user.
- Sessions are time-boxed, single-task and end automatically.

## 3. Production stack (roadmap)

| Layer | Choice | Why |
|---|---|---|
| Extension | Manifest V3, TypeScript | Chrome/Edge/Firefox; least privilege; no remote code in the content script |
| UI | React 19 + Tailwind v4 (shared with the prototype) | Fast iteration, accessible component patterns |
| Task templates | JSON/YAML in a versioned registry | Human review, localisation, rollback |
| Page understanding | DOM-first heuristics + optional consent-based vision | Cost control, determinism, privacy |
| Backend | Small API for templates, domain allow-lists and anonymised telemetry | No personal data stored; EU hosting |
| Co-navigation | WebRTC data channel / WebSocket relay with ephemeral tokens | No page data at rest |
| Analytics | Aggregated, k-anonymous funnel metrics | Measure completion, not identity |

## 4. Privacy and security architecture

- **No credentials, no keystrokes, no clipboard, no cookies** are read or transmitted.
- **No page recording**: snapshots exist only in memory for localisation.
- **Least-privilege manifest**: `activeTab` + host permissions granted per site by the user.
- **Local-first processing**: DOM analysis and profile application run in the extension.
- **Consent gates** for vision fallback and co-navigation.
- **No dark patterns**: Steppy never monetises user data and never promotes third-party offers.

## 5. The prototype in this repository

The demo is a **simulation**: a React app reproduces a City Hall portal and the Steppy experience around it. It exists to make the interaction tangible for evaluation.

Implemented in the prototype:

- Six accessibility profiles applied as real CSS/behaviour changes.
- Before / After / Scam scenario switcher for presentation.
- Guided three-step flow with inline explanation and progress.
- Read-aloud (Web Speech API), session timer, success state.
- Rule-based contextual helper with cited "verified rules".
- Look-alike domain warning with a safe exit.

Deliberately **not** implemented: extension packaging, DOM injection into third-party sites, real AI inference, co-navigation transport. These are scoped in the roadmap, not claimed as done.

## 6. What the prototype proves

1. The interaction model is understandable without training (one step, one action).
2. Accessibility profiles can coexist with a modern, pleasant visual identity.
3. Scam protection can be integrated into the flow rather than bolted on.
4. The same UI can carry both the "before" and the "after" narrative for evaluation.

## 7. Risks and mitigations

| Risk | Mitigation |
|---|---|
| Public sites change and break templates | DOM-independent matchers, generic fallback, template telemetry, 48 h rollback |
| Vision/AI cost per session | DOM-first design, on-device models, caching per page hash |
| Accessibility claims without evidence | External audit + user testing before launch; publish WCAG 2.2 AA report |
| Liability if the guide is wrong | "Steppy explains, the user decides"; clear disclaimers; official site always visible |
| Scam false positives | Allow-list curated with administrations; explainable warnings |
| Adoption by users | Free tier that is genuinely useful, distribution through accessibility associations, universities and senior centres |
