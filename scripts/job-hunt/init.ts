import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { resolveObsidianJobHuntDir, syncObsidianNote, type ObsidianFrontMatter } from "./obsidian";
import { JOB_SEARCH_DIR, loadPipeline, savePipeline, todayIso } from "./pipeline";

const ROOT = fileURLToPath(new URL("../../", import.meta.url));
const PLAYBOOKS_DIR = path.join(JOB_SEARCH_DIR, "playbooks");

type PlaybookDoc = {
  localFile: string;
  obsidianRelPath: string;
  meta: Omit<ObsidianFrontMatter, "updated">;
  body: string;
};

const DOCS: PlaybookDoc[] = [
  {
    localFile: "01-outreach-templates.md",
    obsidianRelPath: "notes/outreach-templates.md",
    meta: { title: "Cold Outreach & Follow-Up Templates", status: "approved", tags: ["job-hunt", "outreach"] },
    body: `# Cold Outreach & Follow-Up Templates

Rules:
- Under 5 sentences on first touch.
- Reference something concrete they shipped, wrote, or raised funding for.
- Connect one verified piece of your stack/work to a real bottleneck they have.
- Include a live link (\`https://wispkit.io\` or \`https://usmangurowa.dev\`).
- NEVER attach a PDF resume to a cold first email. NEVER ask "are you hiring?".

---

## 1. CTO / Founding Engineer Cold Email (Full-Stack Product / SaaS)

**Subject:** Quick note on [Specific Feature/Launch] + TypeScript/React/Node

Hi [First Name],

Saw [Company]'s recent [launch / Series A / changelog post about X] — really sharp move on [specific detail].

I'm a Full-Stack Product Engineer (TypeScript, Next.js, React Native, Node.js, PostgreSQL) who recently shipped AI-agent workflows and session security at Levenza and built [WispKit](https://wispkit.io) solo across web, Android, and automated MikroTik RouterOS management.

If your Q1 roadmap has [specific bottleneck: e.g., multi-tenant billing, mobile parity, or unreliable third-party syncs] competing for founder bandwidth, I can own features end to end from schema to UI.

Here's a 30-second look at my shipped systems: https://usmangurowa.dev — open to a quick 15-minute chat next week?

Usman

---

## 2. AI-Native Startup / Dev-Tools Cold Email

**Subject:** [Company] agent reliability / TypeScript workflows

Hi [First Name],

Been following what you're building at [Company], especially [specific agent / workflow / tool-calling feature].

At Levenza I extended production AI-agent pipelines to handle real-world email attachments (PDFs, images, calendar invites) across Slack and Microsoft Teams, and shipped failure telemetry + deterministic workflow-replay coverage so agent regressions were caught before customers saw them.

I'm looking for my next remote AI-Native Full-Stack role (TypeScript, Vercel AI SDK, Temporal, Braintrust, PostgreSQL) and would love to help harden your Q1 agent roadmap.

Short breakdown of what I've shipped: https://usmangurowa.dev — worth a quick call?

Usman

---

## 3. Contract-to-Hire 30–60 Day Q1 Wedge (December / Early-Jan Budget Hesitation)

**Subject:** Scoped 30-day sprint for [Specific Q1 Feature / AI Workflow]

Hi [First Name],

Congrats on [recent milestone/product release] at [Company].

If full-time Q1 headcount is still finalizing but you have a high-priority TypeScript/React/AI or Expo deliverable sitting on the backlog, I'm available for a scoped 30–60 day paid sprint to ship it end to end (and convert full-time if we love working together).

I recently built and launched [WispKit](https://wispkit.io) solo across web + Google Play and previously engineered production AI workflows at Levenza and payment apps at Chimoney/Scrim.

Portfolio & case studies: https://usmangurowa.dev — happy to send a quick scope idea if there's a bottleneck on your plate.

Usman

---

## 4. Hacker News "Who is Hiring?" Direct Email Reply

**Subject:** [Role Title] from HN — Full-Stack Product Engineer (TypeScript / React / AI)

Hi [First Name / Team],

Saw your HN post for [Role Title] — [one concrete reason their problem/stack caught your eye].

Quick snapshot: 5+ years shipping production TypeScript, React/Next.js, React Native/Expo, Node.js, and PostgreSQL. Most recently built AI-agent attachment workflows, Slack/Teams integrations, failure telemetry, and replay coverage at Levenza; currently shipping [WispKit](https://wispkit.io) solo (web + Google Play).

Case studies: https://usmangurowa.dev · 1-page résumé: https://usmangurowa.dev/resume/product.pdf (or AI track: https://usmangurowa.dev/resume/ai.pdf).

Happy to share a 90-second walkthrough or jump on a quick intro call whenever suits you.

Usman Hassan

---

## 5. Day 4 Follow-Up (Brief Value Note — Never "Just Checking In")

Hi [First Name],

Bumping this briefly — I noticed on [their docs / pricing / app / changelog] that [one specific, respectful observation or small idea relevant to their product].

When I tackled a similar problem on [WispKit / Levenza / Scrim], [one-sentence architectural insight]. Still keen to connect if Q1 engineering bandwidth is opening up.

Usman

---

## 6. Day 10 Final Follow-Up (Graceful Close + Door Open)

Hi [First Name],

I'll keep this super short so I don't crowd your inbox — if [Role / Q1 sprint] isn't a fit right now, no worries at all.

If a TypeScript/React/AI or Expo product bottleneck pops up later in Q1, my case studies and 1-page résumés stay live at https://usmangurowa.dev. Wishing the team a strong launch!

Usman
`,
  },
  {
    localFile: "02-loom-walkthrough-scripts.md",
    obsidianRelPath: "notes/loom-walkthrough-scripts.md",
    meta: { title: "75-Second Loom Walkthrough Scripts", status: "approved", tags: ["job-hunt", "portfolio", "loom"] },
    body: `# 75-Second Loom Walkthrough Scripts (3 Case Studies)

Record each video at 60–90 seconds max. Structure: **Live App (20s) -> Hard Architectural Tradeoff (35s) -> Stack & Ownership (20s)**.
Once recorded, paste each Loom URL into \`demoUrl\` on the matching case study in \`src/data/career.ts\` — the portfolio automatically renders a \`Watch 90s walkthrough\` CTA button.

---

## 1. WispKit (Live SaaS & Mobile Product) — 75s

- **[0:00–0:20] Live App:**
  "Hey, I'm Usman. This is WispKit — a SaaS platform and Google Play Android app I built solo for Wi-Fi hotspot and WISP operators running MikroTik routers. Here's the live dashboard managing routers, printable voucher batches, online payments, and live access-point status."
- **[0:20–0:55] Hard Architectural Tradeoff:**
  "The hardest problem here is that most local WISP operators run behind cellular CGNAT or Starlink with no static public IP. The naive approach forces every operator to configure static IPs or complex VPN tunnels manually — which kills onboarding. Instead, I built automated RouterOS provisioning with outbound NAT-tolerant management and real-time email/Telegram outage alerts, trading a bit more state-sync complexity on my backend for near-zero setup friction on the router."
- **[0:55–1:15] Stack & Ownership:**
  "I own the entire stack solo: TypeScript across Next.js, React Native and Expo for the Google Play app, Node.js, PostgreSQL, and MikroTik RouterOS automation. Happy to walk through the provisioning pipeline on a call."

---

## 2. Levenza (AI Agent Systems & Reliability) — 75s

- **[0:00–0:20] System Context:**
  "At Levenza, I worked as a full-stack Software Engineer on an AI platform automating administrative workflows across desktop clients, backend services, Slack, and Microsoft Teams."
- **[0:20–0:55] Hard Architectural Tradeoff:**
  "When an AI agent touches real company mail — PDFs, images, calendar invites — silent failures destroy user trust fast. Rather than only shipping new prompt paths, I extended the attachment-processing pipelines across Slack and Teams while investing heavily in structured failure telemetry, integration tests, and deterministic workflow-replay coverage. Being able to replay an exact failing workflow locally turned flaky non-deterministic bugs into fast, testable fixes — and alongside that I built full-stack device-session management with single and bulk remote sign-out."
- **[0:55–1:15] Stack & Ownership:**
  "Everything ran end to end in TypeScript across the desktop conversational UI, backend APIs, and agent workflow services. Let's talk if your team is hardening agent workflows for production."

---

## 3. Scrim & Chimoney (Fintech Payments & Wallets) — 75s

- **[0:00–0:20] Live Product:**
  "Here's the fintech side of my work: I built the Scrim rewards and payments app solo from zero to iOS and Android release — which later transitioned into Chimoney's Google Play app — and then joined Chimoney's engineering team to ship wallet, payment, and payout flows across web and mobile."
- **[0:20–0:55] Hard Architectural Tradeoff:**
  "In consumer payments, you have two competing pressures: airtight security for wallets and transfers, and fast iteration when payment UX edge cases hit production. I standardized on Expo paired with native biometric authentication, encrypted secure storage, and controlled OTA updates so critical client fixes could reach users without multi-day store review delays while keeping sensitive key material locked to device hardware."
- **[0:55–1:15] Stack & Ownership:**
  "Built in TypeScript, React Native, Expo, Reanimated, Firebase, and web/API integrations for payments, crypto swaps, and cross-border email/phone transfers."
`,
  },
  {
    localFile: "03-two-minute-narratives.md",
    obsidianRelPath: "notes/two-minute-narratives.md",
    meta: { title: "Two-Minute Interview Narratives", status: "approved", tags: ["job-hunt", "interviews"] },
    body: `# Two-Minute Interview Narratives

Rehearse both out loud until they sound calm, crisp, and technical (under 2 minutes each).

---

## Q1: "Walk me through the hardest system you've shipped."

**Anchor:** WispKit (solo architecture) + Levenza (production AI reliability).

"The toughest end-to-end system I've shipped is **WispKit**, a platform and Android app I built for WISP and Wi-Fi hotspot operators running MikroTik routers.

The core constraint wasn't UI — it was unreliable edge networking. Operators deploy routers behind cellular CGNAT or Starlink with no static public IP, frequent power/uplink drops, and non-technical staff who can't debug RouterOS CLI rules.

I designed an automated RouterOS provisioning flow paired with outbound NAT-tolerant remote management so routers check in cleanly without exposing ports or requiring static IPs. On top of that control plane, I built printable voucher batch generation, online payment verification, real-time access-point outage alerts over email and Telegram, and a React Native / Expo Android app published on Google Play so operators can manage routers from the field.

The key architectural tradeoff was absorbing connection state and retry logic in the backend control plane rather than pushing VPN/static-IP setup onto customers — which made onboarding dramatically simpler and kept alerts reliable over flaky uplinks.

And in a team setting right before that at **Levenza**, the hardest systems challenge was reliability in non-deterministic AI-agent workflows processing email attachments like PDFs, images, and calendar invites across Slack and Teams. Pairing those pipelines with structured failure telemetry, integration tests, and deterministic workflow-replay coverage made production debugging predictable instead of guesswork."

---

## Q2: "How do you use AI in your daily engineering workflow?"

"I treat AI coding agents as high-leverage execution multipliers — not autopilots — and I separate **architecture & verification** from **code generation**.

Before generating code, I define the data model, failure modes, API boundaries, and acceptance invariants myself. Then I direct coding agents on well-scoped vertical slices — schema migrations, API handlers, test harnesses, or repetitive UI plumbing — so iteration speed stays high.

Where I spend the most judgment is **diff review and deterministic verification**: checking edge cases like auth/session boundaries, idempotency on payments or webhooks, N+1 queries, and type safety, then backing every change with Vitest/Playwright checks or workflow replay rather than trusting a green-looking diff.

On the product side, I've gone well beyond basic prompting — building attachment-processing agent pipelines, structured outputs, failure telemetry, and workflow-replay tests in production at Levenza, and working with Vercel AI SDK, Anthropic, Gemini, OpenRouter, Temporal, and Braintrust."
`,
  },
  {
    localFile: "04-linkedin-and-github-audit.md",
    obsidianRelPath: "runbooks/linkedin-and-github-audit.md",
    meta: { title: "LinkedIn & GitHub 30-Second Audit", status: "building", tags: ["job-hunt", "linkedin", "github"] },
    body: `# LinkedIn & GitHub 30-Second Audit

## Status

- [ ] Update LinkedIn headline to Full-Stack Product Engineer (TypeScript / React / AI)
- [ ] Replace LinkedIn About section with proof-of-work summary below
- [ ] Pin top 4 production repositories on GitHub and archive toy projects
- [ ] Upgrade all 4 pinned README files to \`Problem -> Architecture -> Tech Stack -> Key Engineering Decisions -> Live Demo\`

## LinkedIn Profile Overhaul (Phase 1: Dec 16–20)

### Headline (Copy-Paste Ready)
\`Full-Stack Product Engineer (TypeScript · React · Next.js · React Native · AI Agents) | Founder @ WispKit | Ex-Levenza, Chimoney\`

### About Section (Copy-Paste Ready)
Full-Stack Product Engineer with 5+ years shipping production web, mobile, desktop, and backend systems end to end.

I own ambiguous product problems from database schema and API architecture to polished interfaces and production reliability — using TypeScript, React, Next.js, React Native/Expo, Node.js, PostgreSQL, and AI-agent tooling (Vercel AI SDK, Anthropic, Gemini, Temporal, Braintrust).

What I've shipped:
• WispKit (Founder & Sole Engineer): Multi-platform SaaS + Google Play app automating MikroTik RouterOS provisioning, NAT/Starlink-tolerant remote management, voucher billing, online payments, and email/Telegram outage alerts (wispkit.io).
• Levenza (Software Engineer): Production AI-agent workflows processing PDFs, images, and meeting invites across Slack & Microsoft Teams, desktop chat interfaces, device-session security, failure telemetry, and deterministic workflow-replay coverage.
• Scrim & Chimoney (Mobile & Full-Stack): Built and launched iOS/Android wallet, rewards, biometric auth, crypto swap, and global payout products.
• Yusra, Goalr & Brimble: Shipped full-stack brand-wallet commerce, multi-provider health sync (Apple Health, Strava, Garmin, Google Fit), and cloud hosting web platforms.

Open to remote Full-Stack Product or AI-Native Engineering roles — as well as scoped 30–60 day Q1 contracts.

Case studies & 1-page résumés: https://usmangurowa.dev
Email: hello@usmangurowa.dev

## GitHub 30-Second Audit Checklist

1. **Pin exactly your best 4 repositories** on \`github.com/usmangurowa\` (mix of production full-stack, mobile, AI/tooling, and the portfolio/ATS PDF engine).
2. **Archive toy tutorials, half-finished clones, and stale experiments** so CTOs only see high-signal engineering.
3. **Upgrade every pinned repo's README.md** to this exact 5-part structure:
   - **Problem** (2–3 lines: what real operational pain it solves)
   - **Architecture** (clean ASCII/Mermaid diagram showing client -> API -> DB/queue/external services)
   - **Tech Stack** (concise bullet list)
   - **Key Engineering Decisions** (2–3 crisp tradeoffs you made and why)
   - **Live Demo** (production URL + 60–90s Loom link)

## Loose ends

- Confirm exact 4 pinned repos after archiving older repos on GitHub.
`,
  },
  {
    localFile: "05-six-week-battle-plan.md",
    obsidianRelPath: "runbooks/six-week-battle-plan.md",
    meta: { title: "Six-Week Aggressive Job-Hunt Battle Plan", status: "building", tags: ["job-hunt", "runbook"] },
    body: `# Six-Week Aggressive Job-Hunt Battle Plan (Dec 16, 2026 – Jan 31, 2027)

## When to use this

Daily weekday execution playbook for landing a remote Full-Stack Product, AI-Native Full-Stack, or Mobile & Full-Stack engineering offer by January 31, 2027.

## Daily Operating Commands (Local Mac · \`usmangurowa\` repo)

\`\`\`bash
# 1. Start every weekday morning (War Room + live HN + ATS search links + Obsidian sync)
pnpm jobs:source daily
pnpm jobs:pipeline today

# 2. Tailor a strict 1-page ATS resume for a specific JD (never blast identical PDFs!)
pnpm resume:tailor --init acme-product --base product --company "Acme" --role "Full-Stack Product Engineer"
# Edit .job-search/tailor/acme-product.json (top 4 bullets + skills), then render & verify 1-page ATS:
pnpm resume:tailor --spec .job-search/tailor/acme-product.json

# 3. Log every application or outreach immediately (auto-schedules Day 4 & Day 10 follow-ups + syncs Obsidian!)
pnpm jobs:pipeline add --company "Acme" --role "Full-Stack Product Engineer" --channel ats-ashby --posted 2026-12-16 --url "https://jobs.ashbyhq.com/..." --resume custom

# 4. Log Day 4 / Day 10 value-first follow-ups
pnpm jobs:pipeline followup acme --note "Sent architectural note on webhook retries"
\`\`\`

## Status

### Phase 1 (Dec 16 – Dec 20): Rebuild Your Arsenal
- [x] Portfolio rebuilt around Full-Stack Product / AI positioning & 3 heavy-hitter case studies (2026-12-16)
- [x] 3 strict 1-page ATS master PDFs (\`product.pdf\`, \`ai.pdf\`, \`mobile.pdf\`) + JD tailoring CLI (2026-12-16)
- [x] Connected \`obsidian\` MCP server and synced \`job-hunt/\` workspace to Obsidian \`docs\` vault (2026-12-16)
- [x] Scheduled T3 weekday morning digest (08:30 Mon–Fri) + Jan 1 HN launch strike (17:30 WAT) (2026-12-16)
- [ ] Record 3 × 75-second Loom demos ([scripts](../notes/loom-walkthrough-scripts.md)) and add \`demoUrl\` in \`src/data/career.ts\`
- [ ] Merge portfolio rebuild branch to \`main\` and deploy to \`usmangurowa.dev\`
- [ ] Complete [LinkedIn & GitHub 30-Second Audit](linkedin-and-github-audit.md)

### Phase 2 (Dec 21 – Dec 31): Stealth Holiday Strike
- [ ] Mine December 2026 HN thread (\`pnpm jobs:source hn --month "December 2026"\`)
- [ ] Build target list of 30 recently funded Seed/Series A startups
- [ ] Send 5–8 short, value-first cold emails/DMs per day to CTOs & founding engineers ([templates](../notes/outreach-templates.md))
- [ ] Run daily Google Direct ATS searches (Ashby, Lever, Greenhouse)

### Phase 3 (Jan 1 – Jan 15): Peak Q1 Budget Surge
- [ ] Strike Jan 1, 2027 HN "Who is Hiring?" thread within 6 hours of drop (17:00 WAT)
- [ ] Execute weekday rhythm: **5 tailored direct ATS + 5 direct founder outreaches + 3 follow-ups**
- [ ] Activate warm referrals from past teammates (Levenza, Chimoney, Brimble, Yusra, Goalr, GenzTechies)

### Phase 4 (Jan 16 – Jan 31): Convert Interviews & Close
- [ ] Split daily time: 50% live screens, take-homes & practical system design / 50% keeping top-of-funnel active
- [ ] Keep pipeline running until a signed offer is in your inbox

## Loose ends

- Record and wire the 3 Loom walkthrough URLs before Phase 2 cold outreach starts on Dec 21.
- Merge the \`t3/dfe59aa3\` portfolio branch to \`main\` so scheduled T3 morning digests run against the updated scripts in the main checkout.
`,
  },
  {
    localFile: "06-portfolio-rebuild.md",
    obsidianRelPath: "notes/portfolio-rebuild.md",
    meta: { title: "Portfolio & 1-Page ATS Resume Rebuild", status: "shipped", tags: ["job-hunt", "portfolio", "resume"] },
    body: `# Portfolio & 1-Page ATS Resume Rebuild

Summary of the Dec 16, 2026 overhaul of \`usmangurowa/usmangurowa\` (\`usmangurowa.dev\`).

## Positioning Decisions

- **Identity:** Full-Stack Product Engineer (TypeScript / React / AI). Removed every \`frontend\` / \`front-end\` label across portfolio copy, skill groups, \`llms.txt\`, and resumes.
- **Aesthetic:** Kept the monochrome editorial layout (Bricolage Grotesque + Inter, dotted leaders, light/dark paper/ink) while restructuring section hierarchy for a 30-second CTO audit.
- **Availability signal:** Explicitly open to remote Full-Stack Product / AI-Native roles and scoped 30–60 day Q1 contracts.

## Top 3 Featured Case Studies

1. **WispKit** *(Live SaaS & Mobile Product)* — automated MikroTik RouterOS provisioning, outbound NAT-tolerant management behind CGNAT/Starlink, voucher billing, online payments, Telegram/email outage alerts, web + Google Play app.
2. **Levenza** *(AI Agent Systems & Reliability)* — multi-format email attachment ingestion (PDFs, images, calendar invites) across Slack & Microsoft Teams, desktop chat surfaces, full-stack device-session security, failure telemetry, and deterministic workflow-replay coverage.
3. **Scrim & Chimoney** *(Fintech Payments & Wallets)* — solo iOS/Android rewards & payments app (biometric auth, encrypted storage, Expo OTA updates, crypto swaps, global transfers) transitioning into Chimoney, plus web/mobile payout engineering.
- **Archive:** Remaining 8 shipped products (Silo, Kodo, Yusra, Goalr, Brimble, GenzTechies, Penter, WhoDeySell) live in a collapsible archive directly below the 3 case studies.
- **Loom slot:** \`demoUrl\` field on each case study renders a \`Watch 90s walkthrough\` CTA automatically once recorded.

## Three Strict 1-Page A4 ATS Master PDFs

Built via Takumi + \`pdfcn\` and verified by \`pdfjs-dist\` (exact A4, strictly 1 page, \`>= 9.0pt\` embedded Inter/Bricolage fonts, zero raster/hidden elements, live links, PDF structure tags):

- \`/resume/product.pdf\` — **Full-Stack Product Engineer** (97% A4 height, 14 live links)
- \`/resume/ai.pdf\` — **AI-Native Full-Stack Engineer** (94% A4 height, 14 live links)
- \`/resume/mobile.pdf\` — **Mobile & Full-Stack Engineer** (97% A4 height, 14 live links)
- Permanent redirects in \`next.config.mjs\`: \`/resume.pdf\`, \`/resume/general.pdf\`, \`/resume/frontend.pdf\` -> \`/resume/product.pdf\`; \`/resume/backend.pdf\` -> \`/resume/ai.pdf\`.

## Connected Workflows & Obsidian Integration

- **Obsidian MCP Server:** Registered via \`t3_mcp_server_update\` using \`obsidian-mcp@2.0.1\` mounting both \`docs\` (\`/Users/usmangurowa/code/docs\`) and \`personal\` (\`/Users/usmangurowa/Documents/Obsidian Vault\`).
- **Auto-sync:** \`pnpm jobs:init\`, \`pnpm jobs:pipeline\`, and \`pnpm jobs:source\` mirror every playbook, CRM update, and daily HN/ATS digest straight into this \`job-hunt/\` folder in Obsidian while keeping private runtime files in \`.job-search/\` gitignored inside the public portfolio repo.
- **Scheduled T3 Tasks:**
  - Weekday morning sourcing & follow-up digest (Mon–Fri 08:30 WAT)
  - Jan 1, 2027 HN "Who is Hiring?" launch strike (17:30 WAT, 30 min after thread drop)
`,
  },
];

async function main() {
  const today = todayIso();
  await fs.mkdir(PLAYBOOKS_DIR, { recursive: true });
  await fs.mkdir(path.join(JOB_SEARCH_DIR, "tailor"), { recursive: true });
  await fs.mkdir(path.join(JOB_SEARCH_DIR, "resumes"), { recursive: true });
  await fs.mkdir(path.join(JOB_SEARCH_DIR, "digests"), { recursive: true });

  let syncedObsidian = 0;
  for (const doc of DOCS) {
    await fs.writeFile(path.join(PLAYBOOKS_DIR, doc.localFile), doc.body, "utf8");
    const written = await syncObsidianNote(doc.obsidianRelPath, { ...doc.meta, updated: today }, doc.body);
    if (written) syncedObsidian++;
  }

  const state = await loadPipeline();
  await savePipeline(state);

  const obsidianDir = resolveObsidianJobHuntDir();
  console.log(`Initialized private gitignored job-hunt workspace at ${path.relative(ROOT, JOB_SEARCH_DIR)}/`);
  console.log(`  Playbooks: ${DOCS.length} files in .job-search/playbooks/`);
  console.log(`  Pipeline:  .job-search/pipeline.json & .job-search/pipeline.md`);
  console.log(`  Tailoring: .job-search/tailor/ -> .job-search/resumes/`);
  console.log(`  Digests:   .job-search/digests/`);
  if (obsidianDir) {
    console.log(`  Obsidian:  Synced ${syncedObsidian} docs + pipeline + index to ${obsidianDir}/`);
  }
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : error);
  process.exitCode = 1;
});
