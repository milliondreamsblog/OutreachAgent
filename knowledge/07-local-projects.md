# Local Projects (beyond GitHub)

This file captures the parts of Akshat's local `FinalYearProject` folder that GitHub does not fully represent — unpublished local-only builds and local checkouts that run ahead of their remotes — so the knowledge base reflects real on-disk state, not just what has been pushed.

## Local-only projects (not on GitHub)

These have no GitHub repo of their own (their enclosing folders only inherit a stale, unrelated `BST_Visualiser` remote). They are the most important additions because they are invisible from GitHub entirely.

- **SecretQuery** — Anonymous feedback + trackable Q&A app for a small trusted ashram team: askers stay anonymous and get a memorable token (e.g. `gentle-ganga-27`) to retrieve answers at `/track`, with a PIN-pad admin console and email notifications via Resend.
  - Domain: spirituality/feedback
  - Stack: Next.js 15 (App Router), React 19, TypeScript, Tailwind v4, Drizzle ORM, Neon Postgres, PGlite, Resend, jose, zod
  - Why it matters / stage: This is a fully built app — landing tabs, `/track` token flow, `/admin` PIN-pad console, server actions, email, rate limiting, honeypot, and jose-signed sessions. The only git remote is a stale mismatched pointer to `BST_Visualiser.git` with unrelated BST-visualiser commits; no SecretQuery commits exist, so a shipped-quality app is effectively local-only and unpublished.

- **content-engine (Cadence marketing site)** — Astro + TypeScript static marketing/SEO site ("Cadence") for a content-intelligence engine, targeted at Cloudflare Pages with a single server endpoint (`/api/waitlist`) for waitlist signups.
  - Domain: content/AI marketing
  - Stack: Astro, TypeScript, Cloudflare Pages
  - Why it matters / stage: A built site (`src/pages/index.astro`, `Layout.astro`, `global.css`, `api/waitlist.ts`) with `dist/` build output and `.wrangler` config. It lives untracked inside an unrelated parent repo and is not committed anywhere — no dedicated remote.

- **chess** — Early-stage scaffold for a real-time chess app: an empty frontend folder plus a `backend1` TypeScript WebSocket server.
  - Domain: chess/games
  - Stack: TypeScript, Node.js, ws (WebSocket)
  - Why it matters / stage: Not substantive yet — `backend1/src/index.ts` is still the stock 13-line `WebSocketServer` echo boilerplate on port 8080; `frontend/` is empty; no chess logic, matchmaking, or game state. Untracked, no dedicated repo.

- **Exelidraw** — An unmodified create-turbo starter monorepo (two Next.js 16 apps + shared UI/config packages) in a folder named "Exelidraw," apparently the untouched scaffold for an intended Excalidraw-style app.
  - Domain: devtools
  - Stack: Turborepo, Next.js 16, React 19, TypeScript, pnpm workspaces
  - Why it matters / stage: Not substantive — only default Turborepo boilerplate (stock `page.tsx`, stub `@repo/ui`, default README), no drawing/canvas or custom logic. Untracked in the enclosing repo.

- **DrawSlate** — An empty placeholder directory with no files, no `package.json`, no README, and no git repository of its own.
  - Domain: misc
  - Stack: none
  - Why it matters / stage: Empty (`ls -la` shows only `.` and `..`). Placeholder only.

- **plany** — Empty directory with no files, `package.json`, or README; no project content.
  - Domain: misc
  - Stack: none
  - Why it matters / stage: Empty placeholder. Name resembles the known repo "Planny," but the folder holds nothing.

- **porfolio** — An empty npm scaffold named "porfolio" containing only a stub `package-lock.json`.
  - Domain: misc
  - Stack: npm
  - Why it matters / stage: Not substantive — only a stub `package-lock.json` (name `porfolio`, empty packages); no `package.json`, source, or README. Untracked.

## More advanced locally than on GitHub

These do have GitHub repos, but the local copy carries work the remote does not.

- **ContentGenerationAI (PersonaVoiceAgent)** → GitHub repo `ContentGenerationAI`
  - localDelta: HEAD is level with `origin/main`, but the working tree has untracked, uncommitted files not on GitHub: new multi-persona ingest scripts (`src/ingest-linkedin-company-hobbes.ts`, `src/ingest-web-hobbes.ts`, `src/ingest-x-chirag.ts`) plus `image.png` — in-progress work extending the engine to additional subjects (hobbes, chirag) per `MULTI-PERSONA-SCALING-PLAN.md`.

- **bricx (tone-app / BrandVoiceAgent)** → GitHub repo `BrandVoiceAgent`
  - localDelta: The `tone-app` itself is committed/synced to its remote, but the outer `bricx/` workspace additionally carries substantial local-only, non-repo assets: `US-Design-Agencies-Leads.csv`, Siddharth's posts source corpus (`.docx`), a `tone-agent/` voice-critic spec + `examples.json`, design samples, Weekyhits screenshots, and `HANDOFF.md` build notes.

- **Elvyn Chess** → GitHub repo `Elvyn-Chess`
  - localDelta: Local `main` is 4 commits ahead of `origin/main` (unpushed): ships the "My Course" feature (web + mobile — materials, notes, assignments, notification icons), removes its feature flag, a calendar week-strip fix, and regenerated Supabase types. Also untracked working files (screenshots `amboras-draft-filled.png`, `gmail-state.png`, and `.playwright-mcp/`).

- **gangatiramV2** → GitHub repo `gangatiramV2`
  - localDelta: A large untracked lead-generation layer sits on top of the committed React site: Python Playwright scrapers (`run_scraper.py`, `scraper_stealth.py`, `linkedin_search.py`, `extract_agencies_playwright.py`) plus outputs (`extracted_agencies.json`, `final_agency_list.csv` ~72KB, `google_search_results_ranked.csv` ~88KB, `linkedin_results.json`, two ~50KB `agency_research_sheet_v3` markdown files) and a modified `package.json`/lockfile — none of it committed.

- **Tasky** → GitHub repo `Tasky`
  - localDelta: Working tree has an unresolved git merge conflict in `README.md` (status `AA`, two conflict markers present) plus built artifacts (`dist/`) and installed `node_modules`; local state is mid-merge and not equivalent to the clean GitHub HEAD (last commit `3d27ce6`). Contains a `.env` file locally.

## Local ↔ GitHub directory map

| Local Dir | GitHub Repo (or 'local-only') | Category | Domain | Status |
|---|---|---|---|---|
| AI Agents/PersonaVoiceAgent | ContentGenerationAI | ai-agent | content/AI | more-advanced-locally |
| Aksmap | Aksmap | monorepo | productivity/job-search | synced |
| Ashram-Connect | Kirtanam | web-app | spirituality/bhakti | synced |
| bawarchie/orderbyqr | Bawarchi | monorepo | ecommerce/restaurant-tech | synced |
| BricsLab | CMO_agent | ai-agent | content/AI marketing | synced |
| bricx | BrandVoiceAgent | ai-agent | content/AI | more-advanced-locally |
| chess | local-only | web-app | chess/games | local-only |
| content-engine | local-only | web-app | content/AI marketing | local-only |
| DrawSlate | local-only | config-misc | misc | local-only |
| Elvinchess | Elvyn-Chess | fullstack-saas | education/chess-coaching | more-advanced-locally |
| Engram | Engram-s-N-gram | ml-research | ML research / LLM architecture | synced |
| Exelidraw | local-only | config-misc | devtools | local-only |
| Fork_gangatirtham/Ganga-tiram | brajkumardas/Ganga-tiram (external upstream) | fork | spirituality/heritage | synced |
| GangaTiram | GangaTirtham | web-app | spirituality/cultural-heritage | synced |
| gangatiramV2 | gangatiramV2 | web-app | spirituality/heritage | more-advanced-locally |
| payTM/paytm | QuickPay | fullstack-saas | fintech | synced |
| plany | local-only | config-misc | misc | local-only |
| porfolio | local-only | config-misc | misc | local-only |
| portfolio | PortfolioV2 | web-app | portfolio | synced |
| ProjectManagement | ProjectManger | monorepo | productivity/project-management | synced |
| QRey/orderbyqr | orderbyqr (ad1tyayadav, not user's) | web-app | restaurant/food-tech | synced |
| SecretQuery | local-only | fullstack-saas | spirituality/feedback | local-only |
| SignDoc | SignDoc | fullstack-saas | legal-tech / e-signature | synced |
| Tasky | Tasky | fullstack-saas | productivity | more-advanced-locally |
| Whatapp_review/WhatsAppReview | WhatsApp_review_System | fullstack-saas | productivity/customer-feedback | synced |

---
*Generated 2026-07-02 by analyzing the local `FinalYearProject/` directory (one agent per project dir, deduped vs the 55 GitHub repos). See `00-README.md` and `04-projects.md`.*
