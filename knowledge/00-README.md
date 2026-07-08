# Knowledge Base — Akshat Darshi

A structured knowledge base about **Akshat Darshi**, built for two jobs:
1. **Content** — writing posts (LinkedIn/X/Substack) in his real voice.
2. **Cold outreach** — context + positioning for personalized messages (feeds the **Overture** engine in this repo).

Built 2026-07-02 by scraping his public footprint. This is the single source of truth for "who Akshat is."

## Files

| File | What's in it | Use for |
|---|---|---|
| `01-profile.md` | Identity, positioning, per-audience one-liners, contact | Quick brief / top of any prompt |
| `02-experience.md` | Work history, education, IEEE paper (DOI + co-authors), awards, recommendations | Proof & credibility |
| `03-skills.md` | Full tech-stack matrix, *evidenced* (not just claimed) | Matching to roles/JDs |
| `04-projects.md` | **Project catalog** — flagship/production, grouped by category, + full 55-repo index table | Case studies, "what he's built" |
| `05-voice-and-content.md` | **Voice & content engine** — his two writing registers, do's/don'ts, 8 content pillars, 10 ready post hooks, target audiences | Writing posts |
| `06-outreach-angles.md` | **Outreach kit** — positioning one-liners, proof points, 6 recipient-typed message templates, credibility anchors | Cold outreach |
| `07-local-projects.md` | **Local projects beyond GitHub** — local-only builds (SecretQuery, Cadence marketing site) + where the local copy is ahead of the remote + full local↔GitHub dir map | Unpublished / on-disk work |
| `08-linkedin-playbook.md` | **LinkedIn growth playbook** — Adam Robinson's talk distilled & calibrated for Akshat: prolific-zone loop, hook checklist, connect-first 60-day warm-up funnel, fact-patterning, integration checklist for Overture | Content strategy + pipeline design |
| `09-post-queue.md` | **Launch fortnight queue (Jul 9–22, 2026)** — 6 post briefs w/ ready hooks (convocation opener → scars → receipts), pre-launch checklist, engagement-logging spec for the pillar validation loop | What to post next |
| `profile.json` | Machine-readable identity/experience/skills/proof-stats | Programmatic use by Overture/agents |
| `projects.json` | Machine-readable: 55 categorized repos + 10 flagship w/ metrics + language histogram + `localProjects` (25 local dirs) | Programmatic project lookup |
| `overture-voice-profile.json` | Drop-in `VoiceProfile` (matches `lib/types.ts`) — ready to paste into the `/profile` form or seed `data/db.json` | Wire the KB into Overture |
| `sources/` | Raw captures: **`linkedin.md`** (logged-in: full experience + posts), **`x-posts.md`** (logged-in), DDoS essay (technical voice), "Going Home" essay (reflective voice), Codolio CP stats, handles/links | Provenance / verbatim samples |

## The 30-second read
Backend-heavy full-stack + **GenAI/AI-agent** engineer, B.Tech CSE (AI) graduate (**convocation Jul 9, 2026**), based in **Bengaluru**. Currently **Founder's Office @ Bricx** (remote, Jun 2026–present); still open to work (recruiters only, Gurugram +4). Built the **$1B+ real-estate ops platform** at Tracks & Towers (Jan–Jun 2026; 120+ users, 700+ payroll PDFs/month, −40% coordination delay). Prior: **Blu Parrot** (AI-agent platform, Gurugram), **ClimAgro** (IIT Kanpur, ML climate-risk dashboards, 10k+ daily API req), **MANIT** research (−40% CNN latency, **IEEE 2024**). Ships real products with real usage (Bawarchie, RoboRumble 3.0, Talk2PDF) and a deep bench of GenAI agents. **E-Yantra IIT Bombay top 5% (73/1475)**, 2,220 GitHub contributions/yr, 616 DSA/CP problems.

**Two voices:** hard-technical + confessional (the DDoS post-mortem) and reflective/spiritual (the "Going Home" essay). Both are authentically his — don't sand either off.

## Sources & coverage
- ✅ **Portfolio** (milliondreams.vercel.app + /projects + /blog), **GitHub** (72 repos via API, 55 substantive analyzed at README level), **Codolio** (CP stats), **Substack/blog** (2 full essays), **X** (profile/bio), **ResearchGate** (publication).
- ✅ **Local `FinalYearProject/` scan** (25 dirs, one agent each) → `07-local-projects.md` + `projects.json.localProjects`. Surfaced 2 local-only substantive builds (**SecretQuery**, **Cadence** marketing site) and 5 repos whose local copy is ahead of GitHub (PersonaVoiceAgent multi-persona work, the Bricx tone-app workspace, Elvyn-Chess "My Course" feature, gangatiramV2 lead-gen layer, Tasky). Also: `Aksmap` = a full "job-hunter" outreach-automation monorepo (close cousin of Overture), and `payTM`=QuickPay, `QRey`=orderbyqr=Bawarchie source.
- ✅ **LinkedIn** (via logged-in Chrome → `sources/linkedin.md`): full experience timeline, headline, open-to-work, and posts. **Corrected the record:** current role is **Founder's Office @ Bricx** (Jun 2026–present, remote), Tracks & Towers is now past, and it surfaced a role missing from the portfolio (**Blu Parrot**, AI-agent platform, Gurugram). Based in **Bengaluru**; 2,420 followers.
- ✅ **X** (via logged-in Chrome → `sources/x-posts.md`): 209 posts, bio, banner reading-list, voice, and the tagline *"building, slowly. one breath at a time."* Secondary channel (30 followers).

> ⚠️ **Where sources disagree, LinkedIn wins for current role/location — the portfolio is stale on those.** `profile.json`, `01-profile.md`, and `02-experience.md` are reconciled to LinkedIn.
