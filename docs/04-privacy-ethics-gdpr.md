# 04 — Privacy, ethics, GDPR and sustainability

Steppy works with some of the most sensitive moments in a person's life: identity documents, benefits, health appointments, taxes. The product is designed so that **helping does not require taking data**.

## 1. Data minimisation

| Data | Collected? | Where it lives |
|---|---|---|
| Page content (DOM, visible text) | Read locally to build the guide | Memory only, discarded when the step ends |
| Input values (name, ID, phone, card) | **Never read** | Stays in the page, never touches Steppy |
| Passwords / credentials | **Never read** | Stays in the browser |
| Cookies / session tokens | **Never read** | Untouched |
| Accessibility profile | Stored locally (extension storage) | User device |
| Aggregated funnel metrics (step completed, time, error type) | Yes, k-anonymous | EU-hosted analytics |
| Co-navigation session | Ephemeral relay, no recording | Deleted at session end |

**Rule of thumb:** if a feature would need the user's data, the feature is redesigned.

## 2. GDPR compliance

- **Legal basis:** consent for optional features (vision fallback, co-navigation, telemetry); legitimate interest for core local processing, which involves no personal data leaving the device.
- **Data Protection Impact Assessment (DPIA):** required before pilot, because the target group includes vulnerable people and the context is public services.
- **Roles:** for the free tier, everything is processed locally and Steppy is not a controller of page content. For Steppy Plus, Steppy is the **controller** of the minimum account data needed (email, plan, synced profile settings) and acts as a **processor** only when an association or university distributes licences to its members.
- **Rights:** access, rectification, erasure and portability are trivial because there is almost nothing to erase; telemetry is aggregated and non-identifying.
- **Sub-processors:** EU-hosted infrastructure only; no advertising, no data brokerage, no model training on user data.
- **Retention:** telemetry 13 months aggregated; co-navigation sessions seconds-to-minutes; nothing else stored.

## 3. Security

- Least-privilege extension permissions (`activeTab`, per-site host permissions granted explicitly).
- No remote code execution in content scripts (Manifest V3 requirement, also a security choice).
- Signed releases, reproducible builds, dependency scanning.
- Threat model includes: malicious page trying to manipulate the guide, attacker impersonating a helper, extension compromise. Mitigations: allow-listed templates, helper identity via short-lived codes, no credential access to steal.
- Responsible disclosure policy (`SECURITY.md` recommended before public launch).

## 4. Ethical commitments

1. **Autonomy over convenience.** Steppy never completes an action on the user's behalf without an explicit click.
2. **No dark patterns.** No upsells, no "recommended" paid services, no urgency timers, no pre-checked consent.
3. **No surveillance of vulnerability.** We do not build profiles of "people who struggle" for marketing.
4. **Honest claims.** The product is presented as guidance, not as a guarantee; the official site always stays visible and authoritative.
5. **Accessibility of the accessibility tool.** Steppy itself must pass WCAG 2.2 AA with real users, and be usable by keyboard and screen reader.
6. **Scam protection without paternalism.** Warnings explain the evidence and always offer a safe exit; the user keeps the final decision.

## 5. Bias, inclusion and language

- Templates are reviewed for plain language and translated by humans, not machine-only, for the languages we ship.
- The six profiles are starting points, not identities: no forced categorisation, no diagnosis, no medical language.
- Testing panels must include older adults, autistic and dyslexic users, low-vision users, migrants and people with low digital skills — not only colleagues.
- Names, examples and images in the product avoid stereotypes of "helpless elderly users".

## 6. Green IT / sustainability

- **Local-first**: DOM analysis on-device; no server round-trip per step.
- **No video streaming** in guidance; text and CSS only.
- **Light pages**: the extension adds < 150 KB gzipped; the guide UI is rendered with the platform, not a heavy runtime.
- **Vision fallback is opt-in and cached** per page hash to avoid repeated inference.
- **Co-navigation is WebRTC data-only**, no screen video by default.
- Hosting on EU renewable-powered providers; static assets cached aggressively.

## 7. CSR alignment

| Criterion | How Steppy answers it |
|---|---|
| Vulnerable young people | Students navigating their first scholarship, rent-aid or registration procedure; especially neurodivergent young people (ADHD, ASD, dyslexia) who abandon saturated portals. Free tier + distribution through universities and student associations |
| Empowering individuals | Users complete procedures themselves; help never removes control or credentials |
| Inclusion, respect, social connection | Family plan connects generations (a caregiver configures Steppy for an older relative); plain language; no stigmatising language or "helpless user" imagery |

The free tier is the CSR commitment in product form: access to a public service never depends on the ability to pay.
