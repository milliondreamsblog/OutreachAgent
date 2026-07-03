# Overture — personal outreach engine

Find opportunities by sending outreach that actually sounds like you. You define
your voice once, add the people worth reaching, and Overture drafts a
personalized message in your voice for each — you review, tweak, copy, and track
every reply.

Built for outbound job/opportunity hunting: define who you are and what you
want, then work a pipeline of leads from **New → Drafted → Approved → Sent →
Replied**.

Also a final-year engineering project, and deliberately the tool used to run its
own author's job search — every send is real, every reply is data. The
interesting problem isn't "can an LLM write a cold email," it's **can the system
know what it doesn't know about itself, and refuse to make things up under
pressure to sound impressive.** See [`PLAN.md`](./PLAN.md) for the research plan.

### Grounded generation, not just generation

Every draft is checked before a human ever sees it: a separate, adversarial
verification pass decomposes the message into atomic factual claims and traces
each one back to the [knowledge base](./knowledge) or the lead's own context.
Ungrounded claims are rewritten, not flagged-and-ignored. This runs two ways:

- `lib/ai.ts` — direct Anthropic API calls for the hosted app.
- [`.claude/workflows/overture-draft.js`](./.claude/workflows/overture-draft.js) —
  a Claude Code workflow that runs the same draft → verify → write-back pipeline
  at **zero marginal API cost**, driven interactively. This is the primary path
  in day-to-day use.

## How it works

1. **Voice** (`/profile`) — your name, background/proof, what you're looking for,
   tone, and a sample of your real writing. Every draft is written *as you*, from
   this.
2. **Leads** (`/leads`) — add a person (name, company, role, channel, where you
   found them, and context/notes that become the hook). Then **Generate draft** —
   a personalized message written in your voice, leading with something specific
   and true about them.
3. Review the angle, edit inline, **copy**, **regenerate** for alternatives, and
   move the lead through the pipeline as you send and get replies.

## Setup

```bash
cp .env.local.example .env.local   # then add your ANTHROPIC_API_KEY
npm run dev
```

Open http://localhost:3000.

## Stack

- **Next.js 16** (App Router) + **React 19** + **Tailwind v4**
- **Claude** (`claude-opus-4-8` by default) via `@anthropic-ai/sdk`, with adaptive
  thinking + structured JSON output for the drafts
- **Local JSON store** at `data/db.json` — single-user, private, no database to
  run. It's gitignored. Delete the file to reset.

## Notes

- The drafting prompt refuses to fabricate facts about a recipient — the quality
  of a message depends on the context you give it.
- To swap models, set `OUTREACH_MODEL` in `.env.local`.
- Data lives on your machine in `data/db.json`. To back up or move, copy that
  file.
