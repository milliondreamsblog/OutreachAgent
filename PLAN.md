# Overture — Research & Build Plan (Jul–Oct 2026)

## North Star & Thesis

Overture treats cold outreach as a measurable optimization problem under scarce ground truth: a draft is generated from (voice profile, knowledge base, lead, angle, model), the true reward (reply) arrives in single digits per month, so the system's scientific contribution is a **calibrated proxy-reward hierarchy** — a claim-level grounding verifier as a hard admission gate, an LLM judge calibrated against one specific human's approve/reject decisions and edit distances, and a golden set of approved messages as the operational bar — validated end-to-end against real sends from the author's actual job hunt. What's practically at stake is the same thing that makes the evaluation honest: every message goes to a real recruiter or founder during Akshat's final-semester job search, so dogfooding pressure, thesis rigor, and career outcome are one system. The defensible claim is methodology, not a model: *evaluation-first architecture for grounded personal outreach, with claim-level provenance as a generation gate and a single-annotator-calibrated judge* — something neither commercial tools (Apollo/Lavender-class) nor most academic personalization work publishes.

## Execution Model — AI-Native (v2, supersedes the human timeline)

**Claude Code is the engineering team AND the generation engine.** This is not an evenings side project; it is the build that gets Akshat hired, executed at AI speed:

- **Generation engine = saved workflow, $0 marginal cost.** `.claude/workflows/overture-draft.js` reads `data/db.json`, drafts in-voice (grounded against `knowledge/`), adversarially verifies every claim, and writes drafts back — all inside the Claude Code subscription. **The `ANTHROPIC_API_KEY` blocker is dissolved**; `lib/ai.ts` stays as an optional API fallback only. Judging, ablations, and model-tier comparisons (E1–E5) also run as workflows (agent-level `model` overrides give Haiku/Sonnet/Opus arms for free).
- **Build work happens in sprints (working sessions with Claude), not weeks.** The "W1–W9" labels in the roadmap below are *sequence*, not duration — most of it is days of sessions, not months.
- **Only three things are calendar-bound, and none of them are build effort:**
  1. **Reply latency** — real humans take days–weeks to answer, so E6 needs an observation window. Therefore: **start real sends immediately** and keep a steady cadence; the window runs while everything else is built.
  2. **Department dates** — report submission + viva (get exact dates from the guide; work back from those).
  3. **Akshat's 30–60 min/day human loop** — approve/edit drafts, hand-send, log replies, take the interviews. That is the *only* human labor in the system; everything else is delegated.

## Success Criteria

- **Product:** steady real sends from day 1 (6–8/week, quality over volume — the cap is an ethics rail, not a capacity limit); reply rate reported with Wilson CI (≥8% plausible, honest either way); **0 fabricated claims in sent messages** (audited by the verifier stage on every draft); Today-queue opened ≥4 days/week; **$0 marginal generation cost** (workflow engine; API spend only if the fallback path is ever used, capped ≤ $50).
- **Research:** E1–E6 completed with pre-registered decision rules; judge–human κ ≥ 0.6 (or documented fallback executed); verifier precision ≥ 0.85 / recall ≥ 0.90 on labeled claims; a 4-arm ablation table that answers "isn't this a wrapper"; edit-distance trend across ≥3 system versions.
- **Academic:** report chapters drafted incrementally (Ch1 W1 → full draft to guide Sep 18 → submission ~Oct 5); DEMO_MODE deploy + recorded 3-min video + viva Q&A bank; demo rehearsed 3×.
- **Career:** ≥8 build-in-public posts in the confessional-technical register (2,420 LinkedIn followers, 1.7–2.9k impressions/post baseline), ≥1 post >4k impressions; ≥4 warm conversations / ≥2 interviews attributable to sends or posts; public demo URL on resume. arXiv preprint = stretch, never critical path.

## System Roadmap

**v1 (today, built & SSR-verified):** Next.js 16 App Router + React 19, claude-opus-4-8 structured JSON via server actions (`lib/ai.ts`, `app/actions.ts`), atomic local JSON store (`data/db.json`, seeded with real voice profile), pipeline new→drafted→approved→sent→replied→archived. Blocked only on `ANTHROPIC_API_KEY`.

**v2 — Instrumented daily driver (W1–W2):**
- Cost armor before anything: `cache_control` on the stable system-prompt block in `lib/prompt.ts`; `OUTREACH_MODEL_CHEAP` (Haiku) for all later cheap stages; per-call cost log + hard $1.50/day cap surfaced in `components/nav.tsx` (the tone-app $5/run lesson, applied day 1).
- Fix draft overwrite: snapshot original generated text vs final sent text; append-only `data/events.jsonl` (every draft, score, edit, approval, outcome) — edit distance must exist before any experiment.
- **Today queue** on `/`: send-today / follow-up-due (`sent` sets `nextActionAt = +4d`) / log-replies; manual reply-paste + `replySentiment` on `lead-card.tsx`. No inbox integration, ever (gate: >20 replies/month — won't trip).
- Storage: stay on JSON; add Zod parse on load, `db.version`, daily rotating backups. PGlite (proven in SecretQuery) only if a written gate trips; **never Neon for real outreach data**.

**v3 — Grounded generation + eval (W3–W6):**
- Grounding verifier: port PersonaVoiceAgent's claim-decomposition critic (Haiku entailment vs `knowledge/` + lead context); inline red/yellow provenance highlights in review UI; flagged-not-blocking until E2 passes, then hard gate.
- Lead-research dossier: **copy functions, not repos** — Playwright public-page extraction from PersonaVoiceAgent, ICP-scoring types from Aksmap as a pure `scoreFit()` function. Aksmap's Inngest/Resend auto-send spine is a *named non-goal* (human-in-the-loop is the thesis). LinkedIn pages stay manual paste — no logged-in automation.
- `eval/` CLI harness + rubric judge; `/stats` page (angle × channel → sent/replied, edit ratio) fed from `events.jsonl`.

**v4 — Adaptive layer (W7–W9, stretch-ordered):** Haiku follow-up drafting (two-touch: +4d nudge, +9d value-add from `knowledge/04-projects.md`); taste loop (approved low-edit sends auto-candidate into golden set; weekly edit-pattern → proposed lint rules); best-of-3 angle rerank *only if* E-supported; `DEMO_MODE=1` synthetic-data Vercel deploy behind basic auth + recorded demo video. Cut first under time pressure.

## Evaluation Harness

**Golden set** (`eval/golden/`): bootstrap 12–15 approved messages in W1 (some hand-written, some generated-then-edited to "I would send this"), spanning the 6 recipient types in `knowledge/06-outreach-angles.md` and both channels — the exact pattern that worked in PersonaVoiceAgent's `engine/rubric/approved-examples.md`. Growth rule: approved sends with normalized edit distance < 0.15 auto-candidate; monthly curation caps at ~30. **Leakage rule:** few-shot anchors in the judge prompt are disjoint from anything the judge is evaluated on; a calibration holdout is frozen W1.

**LLM judge** (Sonnet-tier, cached prefix): three axes with anchors quoted from his own approved/rejected texts — personalization-grounding, voice-fidelity (register rules learned from Divij's staccato/comma-soup rejections), hook-quality (adapted `engine/rubric/hook-playbook.md`). Pairwise mode with position-swap (disagreement = tie) is primary for ablations; generator and judge use different model tiers. Calibration is **measured, not assumed** (E1), with a pre-committed fallback.

**Anti-fabrication gate:** claim extraction (Haiku) → KB/context tracing → per-claim provenance table shown in the review UI (product feature *and* eval component). Deployed as hard gate only after E2 proves recall; one-click "assert grounding" override logs a labeled example.

**Outcome logging:** everything appends to `events.jsonl`; `/stats` tables and every thesis figure are script-generated from it.

**Signal composition under tiny n:** R1 (judge, dense, ~$0.01) → R2 (approve/reject + edit distance, ~daily) → R3 (reply, sparse, weeks). Ablations are *decided* at R1/R2; R3 only validates the proxy chain directionally with Wilson CIs. At ~75 sends and ~8 replies, per-arm reply comparisons are underpowered — the thesis says so up front, which is a strength at viva, not a weakness.

## Experiments

Pre-registered in `eval/PROTOCOL.md` (W2). Triage order if time compresses: E1 > E2 > E3 > E6 > E4 > E5.

**E1 — Judge calibration (W4).** *Hypothesis:* a rubric-anchored, golden-set-few-shot judge agrees with Akshat at κ ≥ 0.6 and ≥ 75% pairwise accuracy. *Method:* 40 drafts across 15 leads labeled approve/reject + 30 randomized blind pairs (reduced from Plan-1's 60/40/150 load to fit ~10 evening hrs/week). *Metric:* Cohen's κ (with its own CI — wide at n=40, reported honestly), pairwise accuracy, Spearman ρ vs edit distance. *Decision:* κ ≥ 0.6 → judge drives ablations. 0.4–0.6 → one rubric iteration, retest. < 0.4 → judge demoted to advisory; ablations run on human pairwise labels at smaller n.

**E2 — Verifier quality (W5).** *Hypothesis:* claim extraction + KB tracing reaches ≥ 0.90 recall on ungrounded claims at ≥ 0.85 precision. *Method:* ~100 atomic claims from ~30 drafts hand-labeled grounded/ungrounded/opinion with KB source lines. *Metric:* precision/recall; % drafts blocked. *Decision:* recall ≥ 0.90 → hard gate on. Below → stays flagged-not-blocking while the extractor iterates. Precision < 0.85 → override button ships.

**E3 — Component ablation (W6).** *Hypothesis:* full Overture beats (a) generic template, (b) no-voice-profile, (c) no-KB-context arms on pairwise preference — the direct answer to "GPT wrapper." *Method:* 20 leads × 4 arms, paired design, judge pairwise + 15 human blind picks; gate-failure rate per arm. *Metric:* pairwise win rate per contrast. *Decision:* full wins ≥ 65% vs each arm → defaults locked. If KB-on *raises* fabrication (the PersonaVoiceAgent audit's fact-remixing failure), add mode-routing per recipient type before concluding. **No template arm is ever sent to a real lead** — this experiment lives entirely at proxy level.

**E4 — Model tier (W7).** *Hypothesis:* with gate + scaffolding, a cheaper tier reaches ≥ 95% of Opus's pairwise parity. *Method:* 15 leads × 3 tiers (Haiku/Sonnet/claude-opus-4-8 via `OUTREACH_MODEL`). *Metric:* pairwise vs Opus; $/approved draft. *Decision:* cheapest tier within 5% parity ships — the cost-quality Pareto figure.

**E5 — Taste loop (W8–W10, longitudinal).** *Hypothesis:* golden-set growth + accepted lint rules raise first-pass approval and cut median edit distance vs the W3–W7 baseline (measured, not invented). *Method:* interrupted time series; generation prompt frozen except loop-injected content; weekly recipient-type mix logged as confound. *Metric:* weekly approval %, median edit distance, rules retained. *Decision:* edit distance −30% → headline result; flat → reported honestly with rules-only vs examples-only mini-ablation on 10 leads.

**E6 — Proxy-chain field validation (W10, analysis of all W3–W11 sends).** *Hypothesis:* judge score and low-edit approval are directionally predictive of reply. *Method:* observational — all ~60–90 real sends (no control arm; every send is his best shot, logged with condition metadata). Logistic regression reply ~ judge_total + edit_distance + channel + recipient_type; Wilson CIs; power stated. *Decision:* nothing ships on this; it is the validation chapter. Null result → discussion section, still publishable-shaped.

## Execution Plan — Build Sprints + Calendar Anchors

Build work is done in **sprints with Claude Code** (a sprint ≈ one working session, not a week). Only the calendar anchors are time-bound.

**Sprints (in order; most are back-to-back sessions):**

| Sprint | Ships | Status |
|---|---|---|
| S0 — Engine | `.claude/workflows/overture-draft.js`: load → in-voice draft (KB-grounded) → adversarial claim verification → atomic write-back. $0 cost. | ✅ built + live-tested 2026-07-02 |
| S1 — Instrumentation | `events.jsonl` (append-only: draft/edit/approve/send/reply events), original-vs-sent draft snapshots (edit distance exists from day 1), Today-queue on `/` (send-today / follow-up-due / log-reply), reply-paste + sentiment on lead-card | next |
| S2 — Eval harness | `eval/golden/` (12–15 approved examples + frozen holdout), `overture-judge` workflow (3-axis rubric, pairwise + position-swap), `eval/PROTOCOL.md` pre-registering E1–E6 | after S1 |
| S3 — Verifier UI | Per-claim provenance table in the review UI (the workflow already verifies; surface it), one-click override with logging | after S2 |
| S4 — Dossier agent | `overture-research` workflow: sourceUrl → scraped public-page dossier → ICP fit score (port PersonaVoiceAgent extraction + Aksmap scoreFit as functions) | after S2 |
| S5 — Stats + experiments | `/stats` (angle × channel outcomes, edit-distance trend), then run E1→E5 as workflows in quick succession (labels are the only human bottleneck: ~2–3 hrs of Akshat's judgments per experiment) | after S3 |
| S6 — Demo + deploy | `DEMO_MODE=1` synthetic-data Vercel deploy, 3-min recorded demo, viva failure kit | before submission |

**Calendar anchors (the only real dates):**
- **Now → continuously:** 6–8 real sends/week, starting this week — E6's observation window is the one thing that cannot be compressed, so it starts first.
- **+6 weeks of sends minimum** before E6 analysis is meaningful (~mid-Aug if sends start now).
- **Dept dates:** confirm submission + viva dates with the guide THIS WEEK; freeze features 4 weeks before submission, full report draft to guide 2.5 weeks before, rehearse viva 3×.
- **Content:** one build-in-public post per shipped sprint/experiment (the 12-post series), in the confessional-technical register.

## Report & Viva Map

- **Ch1 Problem & Objectives** — written W1; targets from §Success Criteria, answered in Ch5.
- **Ch2 Related Work** — W2 sprint; honest lineage section on Aksmap (volume-oriented predecessor) and PersonaVoiceAgent (grounding prior art he owns) — examiners reward disclosure, punish recycling.
- **Ch3 System Design** — mostly *exists* (v1 architecture, knowledge base, prompt assembly); ADRs (JSON-first, no auto-send, storage gate) written as decisions land.
- **Ch4 Implementation** — produced by v2/v3 builds; prompt templates + provenance-annotated samples in appendices.
- **Ch5 Evaluation** — E1/E2 = methods; E3/E4 = ablation results; E5 = adaptation; E6 = field validation. Every table regenerated by script from `events.jsonl`.
- **Ch6 Ethics** — §8 below, ~6 pages, including the W7 prompt-injection test.
- **Ch7 Limitations & Future Work** — single annotator, small n, English-only, plus the cut list as future work.

**Demo script (7 min, rehearsed 3×):** paste lead URL → dossier with verbatim quotes → generate live → verifier catches an injected fabrication on screen → provenance table → edit, approve, queue → `/stats`: ablation table, edit-distance trend, "this system produced N real conversations." Failure kit: recorded screencast, seeded demo db, offline cached generations, local dev server — no live-API dependency.

## Ethics & Safety Rails

- **Human-in-the-loop guarantee:** no send path exists in the codebase — pipeline stops at `approved`; a human copies, pastes, and sends every message. Aksmap's Resend/Inngest auto-send was *deliberately not ported*; this is documented as a design axiom, not a gap.
- **Consent & targeting:** hand-picked leads with legitimate professional interest (job application), `sourceUrl` provenance stored per lead; no bulk scraping, no purchased lists; volume capped 6–8/week.
- **ToS:** no automation against logged-in LinkedIn (drafting only; an account ban would damage the actual job hunt); Playwright touches public pages only; email from his own account, no sequences.
- **Legal & disclosure:** CAN-SPAM, GDPR legitimate interest, India DPDP Act 2023 addressed in Ch6; a reasoned position on AI disclosure grounded in AIMC literature (AI-drafted, human-verified, human-sent — with the fabrication gate as the truthfulness guarantee).
- **Privacy:** real names/messages/replies never leave the machine — deploys are DEMO_MODE synthetic only; posts and report appendices redact all recipients; prompt injection via pasted lead context is quarantined and tested (W7).

## Risks & Kill Criteria

1. **Human-loop starvation (full-time Bricx role; the bottleneck is Akshat's judgments + sends, not build).** Mitigation: builds are delegated to Claude sprints; his loop is capped at 30–60 min/day (approve, send, log, label in batches); triage order (E1>E2>E3>E6>E4>E5); freeze 4 weeks pre-submission sacred. **Kill:** E1+E2 labels not done 6 weeks before submission → cut E4+E5 entirely; E1/E2/E3/E6 alone is the minimum defensible thesis.
2. **Judge fails calibration.** Mitigation: pre-committed fallback (advisory judge, human pairwise labels). **Trigger:** κ < 0.4 after one rubric iteration → reframe Ch5 around "when LLM judges fail single-user calibration."
3. **Cost blowout — largely dissolved.** Generation, judging, and experiments run through Claude Code workflows at $0 marginal (subscription). The paid-API path (`lib/ai.ts`) is a fallback only; if ever activated it gets the tone-app armor (daily cap, Haiku tiering, cached prefix). **Kill:** any fallback week > $10 → back to workflows-only.
4. **Send/reply volume shortfall starves E6.** Mitigation: Today queue makes sending sustainable; generation-side metrics (fabrication, edit distance, cost) carry the eval chapter regardless. **Descope trigger:** < 30 sends by Aug 16 → E6 becomes descriptive deployment reporting, stated in Ch7.
5. **Scope creep (documented 55-repo pattern).** Mitigation: cut list written into AGENTS.md in W1 — no inbox APIs, no auto-send, no multi-user, no Chrome extension, no Neon, no fine-tuning; storage migration only via the written gate. **Trigger:** any feature not on this roadmap requires an ADR justifying which experiment it serves, else it's future work.

## Immediate Checklist — Division of Labor

**~~Fund the Anthropic account~~ — no longer needed.** The workflow engine replaced the API path.

**Claude executes (say the word, each is a session):**
1. ✅ S0 engine (`overture-draft` workflow) — built, live-tested, drafts written back to `db.json`.
2. S1: `events.jsonl` + draft snapshots + Today-queue + reply logging.
3. S2: golden-set bootstrap (generate candidates for Akshat to approve/reject — his judgment, Claude's typing), judge workflow, `eval/PROTOCOL.md`.
4. Cut list into AGENTS.md (no auto-send, no LinkedIn automation, no inbox API, no cloud store for real data, no multi-user).
5. Ch1 draft (~4 pages) from §Success Criteria; chapters accumulate as experiments land.
6. S3–S6 in order.

**Only Akshat can do (the human loop, 30–60 min/day):**
1. Confirm submission + viva dates and report format with the guide — the ONLY hard deadline input.
2. Enter 8–10 real leads (people he genuinely wants to reach) into `/leads`.
3. Review the generated drafts: approve / edit / reject — every judgment becomes training + eval data.
4. Hand-send approved messages from his own accounts; paste replies back in.
5. Publish post #1 — "I'm building an AI to run my own job hunt, publicly" — pinning the series.
6. Show up to the interviews it produces.

---
*Synthesized 2026-07-02 by a 7-agent judge-panel workflow: 3 independent plans (research / product / examiner lenses) scored by 3 adversarial judges (feasibility, rigor, payoff), then merged. Companion docs: `knowledge/00-README.md` (who Akshat is), `knowledge/06-outreach-angles.md` (message kit).*
