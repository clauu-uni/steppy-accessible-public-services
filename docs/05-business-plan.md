# 05 — Business plan (B2C)

## 1. Model in one sentence

**Free for everyone, forever, for the essential procedure; a low-cost subscription for the people who want more help.** Steppy is a consumer product (B2C), distributed through browser extension stores, accessibility associations and universities — not sold to institutions.

Why B2C:
- The people who need Steppy most are not the ones who buy software; a paid enterprise layer would leave them out.
- A local-first architecture makes the marginal cost per user cents, so a €2.99–3.99 subscription is sustainable.
- Trust is the product. An accessibility tool bought by the institution it is auditing is structurally conflicted; an independent consumer tool is not.

## 2. Plans

### Free — universal access guaranteed (permanent)

| Included | Notes |
|---|---|
| Visual simplification (menus, banners, dense text) | The core "clean the screen" layer |
| All 6 accessibility profiles | Contrast, typography, spacing, keyboard, captions, read-aloud |
| Guided navigation in essential public procedures | Phase 1 scope: appointments, registry, scholarships, public health |
| Basic security alerts | Look-alike domain warning, safe exit |
| Local-first processing | No account required to use the free tier |

The free tier is not a demo: it is the product's social contract. Nobody is excluded for economic reasons.

### Steppy Plus — €2.99–3.99 / month

| Included | Why people pay |
|---|---|
| Unlimited contextual (?) assistant | The most-used feature once users discover it: "why do they need this?", "is this safe?", "can I skip it?" |
| Plain-language translation of long PDFs and legal texts | Scholarship rules, tax notices, insurance conditions |
| Profile sync across devices | A son or daughter configures Steppy remotely for a parent; the parent just opens the browser |
| Advanced anti-scam alerts | Reputation checks, payment-request detection, guided recovery |
| Priority on new procedure templates | Early access to the procedures users request most |

Pricing variants:
- **Monthly:** €3.99
- **Annual:** €29.99 (≈ €2.50/month)
- **Family:** €5.99/month for up to 5 linked profiles (the caregiver use case)

No ads, no data selling, no upsell inside the guidance flow. Paid features are *more help*, never *less safety*.

## 3. Unit economics (illustrative, year 1–2)

| Metric | Assumption |
|---|---|
| Free → Plus conversion | 3–6% of monthly active users |
| Blended ARPU (Plus) | €3.20/month |
| Cost to serve one free user | €0.01–0.03/month (static guidance, cached templates) |
| Cost to serve one Plus user | €0.25–0.60/month (AI assistant usage, PDF processing) |
| Gross margin (blended) | ~85% |
| CAC (organic + partnerships) | €6–12 |
| Payback | < 4 months |
| Target LTV | €45–70 |

The architecture is what makes this work: page understanding runs **locally**, templates are authored once and reused by thousands of users, and the AI assistant is metered and cached. Marginal cost stays close to zero while perceived value stays high.

## 4. Market

- **87 million** people with disabilities in the EU.
- **~21%** of the EU population is 65 or older, and rising.
- Roughly **4 in 10** EU adults lack basic digital skills (Eurostat).
- **Every** adult interacts with public administration; the pain is universal, the intensity is concentrated in the groups above.

Illustrative B2C sizing: 1 million active free users in five years, 4% conversion at €3.20 = **~€1.5M ARR** from subscriptions alone, before family plans, annual prepay and future B2B2C distribution partnerships (e.g. an association offering Steppy Plus to its members).

## 5. Go-to-market

**Where the users already are:**

1. **Browser extension stores** (Chrome, Edge, Firefox) — search intent: "accessibility", "reader mode", "senior friendly".
2. **Accessibility associations and patient organisations** — they recommend tools; a free tier is an easy recommendation.
3. **Universities and student services** — first procedures (scholarships, enrolment) are the entry point for young users; student associations distribute.
4. **Senior centres, libraries and digital-inclusion programmes** — workshops where the family plan is set up once and used at home.
5. **Content and SEO in plain language** — "cómo pedir cita previa", "qué es el empadronamiento", each article ending in "do it with Steppy".

**Growth loop:** a family member installs Steppy for an older relative → the older relative uses it weekly → the family member keeps it for themselves. The caregiver is the distribution channel.

**Trust signals:** independent accessibility audit of our own extension, published privacy policy in plain language, no account required for the free tier, open documentation in this repository.

## 6. Funding (without contradicting B2C)

| Source | Use |
|---|---|
| Social-innovation and digital-inclusion grants (EU, national, regional) | MVP completion, accessibility audits, free-tier infrastructure |
| University grants and entrepreneurship programmes (UPV) | User research, legal/GDPR advice, pilots |
| Public accessibility programmes and NGO partnerships | Distribution to older adults and disabled users |
| Revenue from Steppy Plus | Sustains the free tier and the team from year 2 |

No institutional sales team, no procurement cycles: the plan does not depend on a B2B contract to survive.

## 7. Budget — first 18 months (€120k, lean by design)

| Line | € | Notes |
|---|---|---|
| Engineering (part-time founders + one contractor) | 45,000 | Extension, templates, sync backend |
| Accessibility audit & user research | 18,000 | External audit, incentives for testers across the 6 profiles |
| Legal, GDPR/DPIA, store compliance | 12,000 | DPIA, privacy policy, terms |
| Infrastructure | 9,000 | EU-hosted, local-first, metered AI |
| Design and brand (mascot, illustrations) | 12,000 | The mascot is part of the product |
| Dissemination (events, video, plain-language content) | 14,000 | Associations, universities, workshops |
| Contingency | 10,000 | |

## 8. Risks

| Risk | Mitigation |
|---|---|
| Low free → paid conversion | Keep the free tier genuinely useful; charge for *more help*, not for safety; family plan targets the real payer (the caregiver) |
| AI assistant cost per user | Metering, caching, local models where possible, strict scope (procedure questions only) |
| Browsers ship native "reader" features | They clean the page; we guide the task and protect from scams. Different job. |
| Trust ("another extension reading my pages") | Local-first processing, no input-value access, open documentation, external audit, no account for free tier |
| Extension store policy changes | Multi-store distribution plus a web-app fallback for core features |
| Accessibility claims challenged | External audit before any public claim; publish what we do and do not guarantee |

## 9. Milestones

| When | Milestone |
|---|---|
| Q1 2027 | Extension beta on 1 real public portal; 15-user study across profiles |
| Q2 2027 | Public launch of the free tier (Chrome/Edge/Firefox) |
| Q3 2027 | Steppy Plus launch; first 1,000 monthly active users |
| Q4 2027 | 5,000 MAU, family plan, first association partnerships |
| 2028 | Phase 2 (banking, private health, utilities); 25,000 MAU |
