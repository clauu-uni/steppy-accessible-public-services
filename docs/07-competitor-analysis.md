# 07 — Competitive landscape and differentiation

## 1. The four existing answers (and why they are not enough)

### a) Accessibility overlays and widgets
*Examples: accessiBe, UserWay, EqualWeb, Recite Me.*

They inject a toolbar that changes colours, font size or contrast, and sometimes auto-"fix" markup.

**What they do well:** cheap, fast to deploy, raise awareness, give institutions a visible compliance signal.

**Gap for our users:** they change **presentation**, not the **task**. A 78-year-old who does not understand "Pursuant to Article 44/2025, applicants must declare…" is still stuck. Overlays also cannot adapt a flow, explain *why* a field is asked, or guide the next click. Several national regulators and disability organisations have criticised overlay "fixes" as insufficient and sometimes harmful.

**Steppy's position:** complementary. Steppy does not claim to make the site conformant; it makes the *procedure* achievable for the person in front of it.

### b) Human assistance services
*Examples: Be My Eyes, Aira, remote support from family (TeamViewer, AnyDesk, phone calls).*

**What they do well:** a human can solve anything; trusted for complex situations.

**Gap:** requires another person to be available, transfers control (in remote-desktop tools the helper sees and can use everything, including credentials), and does not scale. It also teaches dependence rather than autonomy.

**Steppy's position:** replaces the phone call with an answer grounded in the page, and keeps autonomy intact: the user stays in control of every action. (Optional co-navigation, where a trusted helper sees the step but never the data, is on the roadmap.)

### c) Plain-language and translation tools
*Examples: browser translate, ChatGPT-style assistants, institutional "easy-read" pages.*

**What they do well:** explain text.

**Gap:** explanation without **action**. They do not know which button to press, cannot follow multi-step procedures, and are prone to confidently wrong answers on bureaucratic rules.

**Steppy's position:** explanations are attached to a task template and to the real element on the page, with a "verified rule" source.

### d) Chatbots on public sites
*Examples: institutional virtual assistants.*

**What they do well:** answer FAQs at scale.

**Gap:** they live inside one institution, answer in text, and often cannot see the page the user is on. They also cannot protect against look-alike domains.

**Steppy's position:** cross-institution, page-aware, and security-oriented.

## 2. Comparison table

| Capability | Overlays | Human help | Translate/AI chat | Institutional chatbot | **Steppy** |
|---|---|---|---|---|---|
| Adapts visual accessibility | ✅ | ❌ | ❌ | ❌ | ✅ |
| Combines profiles (autism, dyslexia, low vision, motor, deaf, screen reader) | Partial | ❌ | ❌ | ❌ | ✅ |
| Explains *why* a field is requested, in plain language | ❌ | ✅ (varies) | Partial | Partial | ✅ |
| Guides the actual next click on the real page | ❌ | ✅ | ❌ | ❌ | ✅ |
| Human help without exposing credentials or data | ❌ | ❌ | ❌ | ❌ | ✅ |
| Scam / look-alike domain protection inside the flow | ❌ | ❌ | ❌ | ❌ | ✅ |
| Works across institutions, not only one portal | ✅ | ✅ | ✅ | ❌ | ✅ |
| Measurable completion impact | Partial | ❌ | ❌ | Partial | ✅ |
| Free for the end user | Sometimes | ❌ | ✅ | ✅ | ✅ |

## 3. Why this is defensible

1. **Task templates are the moat.** Anyone can add a contrast toggle; mapping hundreds of real procedures, in several languages, with verified rules, is slow work that compounds.
2. **Trust in public procurement.** Pilots, audits, DPIAs and references take years to build.
3. **Safety architecture.** "Help without seeing data" is a design constraint that cannot be retrofitted into remote-desktop or screen-sharing products.
4. **Distribution.** Working with municipalities, NGOs and CSR programmes creates a channel that pure SaaS competitors do not have.

## 4. What we deliberately do *not* build

- Another overlay claiming to "fix" accessibility compliance.
- A general-purpose AI assistant that answers anything (unverifiable, risky in bureaucratic contexts).
- A remote-control tool (privacy risk).
- A data business (incompatible with the mission and with public-sector procurement).

## 5. Positioning statement

> For every person who has ever abandoned a public-service procedure, Steppy is the accessibility layer that turns it into a guided, scam-safe journey — explaining what the page asks and what to do next, on the official site. Unlike accessibility overlays, it works on the **task**; unlike remote support, it protects **autonomy and privacy**; and it is **free for the essential procedure**, because access to a public service cannot depend on a subscription.
