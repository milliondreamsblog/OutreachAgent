export const meta = {
  name: 'overture-draft',
  description: 'Zero-API-cost Overture engine: drafts in-voice outreach for pending leads in data/db.json, grounds every claim against knowledge/, verifies, and writes drafts back',
  whenToUse: 'Run whenever Overture leads need (re)drafting — "run overture-draft". Optional args: {leadIds: string[] (draft exactly these), redraft: true (also redo already-drafted leads)}',
  phases: [
    { title: 'Load', detail: 'Read db.json: voice profile + leads needing drafts' },
    { title: 'Draft', detail: 'Per lead: enrich from sourceUrl if thin, draft in voice, verify grounding' },
    { title: 'Save', detail: 'Write drafts back into db.json atomically' },
  ],
}

const A = (typeof args === 'string') ? JSON.parse(args) : (args || {})
const BASE = 'C:/Users/Akshat Darshi/Desktop/cohort assigment/FinalYearProject/PersonalOutreach'
const DB = BASE + '/data/db.json'
const KB = BASE + '/knowledge'

// ---------- Phase 1: Load ----------
phase('Load')
const LOAD_SCHEMA = {
  type: 'object',
  properties: {
    profile: { type: 'object', description: 'the VoiceProfile object from db.json, verbatim' },
    leads: { type: 'array', items: { type: 'object' }, description: 'full lead objects needing drafts' },
  },
  required: ['profile', 'leads'],
  additionalProperties: false,
}
const sel = A.leadIds && A.leadIds.length
  ? `leads whose id is in this list: ${JSON.stringify(A.leadIds)}`
  : (A.redraft
    ? `leads with status "new" or "drafted"`
    : `leads with status "new", plus any lead with an empty drafts array (regardless of status, except "archived")`)
const loaded = await agent(
  `Read the JSON file at "${DB}". Return the "profile" object verbatim and the subset of "leads" that need drafting: ${sel}. Return each selected lead as its complete object. If the file is missing or no leads match, return profile (or {}) and an empty leads array.`,
  { label: 'load-db', phase: 'Load', effort: 'low', schema: LOAD_SCHEMA }
)
const profile = loaded ? loaded.profile : {}
const leads = (loaded && loaded.leads) ? loaded.leads : []
log(`${leads.length} lead(s) need drafts`)
if (!leads.length) return { updated: 0, message: 'No leads need drafting. Add leads in the UI (/leads) or pass {redraft:true}.' }

// ---------- Phase 2: Draft + Verify (pipeline, no barrier) ----------
phase('Draft')
const CHANNEL_RULES = {
  email: 'Channel: cold email. Write a subject line (specific and non-spammy — never "Quick question" or "Opportunity") and a body of roughly 90-130 words. A sign-off is appropriate.',
  linkedin: 'Channel: LinkedIn DM / connection note. Very short — 40-90 words. No subject line (empty string). No formal sign-off; end naturally.',
  x: 'Channel: X (Twitter) DM. Very short and conversational — 30-70 words, lowercase-friendly if it matches the voice. No subject (empty string), no sign-off.',
  other: 'Channel: short direct message. Under 90 words. No subject unless it clearly helps.',
}

const DRAFT_SCHEMA = {
  type: 'object',
  properties: {
    angle: { type: 'string', description: 'one sentence naming the specific personalization hook the message leans on' },
    subject: { type: 'string', description: 'email subject, or empty string for DM channels' },
    message: { type: 'string', description: 'the full outreach message, ready to send' },
  },
  required: ['angle', 'subject', 'message'],
  additionalProperties: false,
}

const VERIFY_SCHEMA = {
  type: 'object',
  properties: {
    grounded: { type: 'boolean', description: 'true if every factual claim traced to a source' },
    claims: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          claim: { type: 'string' },
          status: { type: 'string', description: 'grounded | ungrounded | opinion' },
          source: { type: 'string', description: 'file/line or lead-context snippet that supports it; empty if ungrounded' },
        },
        required: ['claim', 'status', 'source'],
        additionalProperties: false,
      },
    },
    finalAngle: { type: 'string' },
    finalSubject: { type: 'string' },
    finalMessage: { type: 'string', description: 'the message after fixing any ungrounded claims (identical to input if all grounded)' },
    notes: { type: 'string', description: 'one-line audit note for the review UI' },
  },
  required: ['grounded', 'claims', 'finalAngle', 'finalSubject', 'finalMessage', 'notes'],
  additionalProperties: false,
}

const results = await pipeline(
  leads,
  // Stage 1: draft in voice
  (lead) => agent(
    `You are a ghostwriter drafting ONE outbound outreach message AS Akshat Darshi, first person — never as an assistant, never third person.\n\n` +
    `# Who you are writing as (VoiceProfile from his app)\n${JSON.stringify(profile)}\n\n` +
    `# The recipient (lead)\n${JSON.stringify(lead)}\n\n` +
    `# Research step\nIf the lead's "context" is thin (under ~200 chars), OR the context explicitly asks you to research/fetch the site, and "sourceUrl" is a public page: load WebFetch via ToolSearch ("select:WebFetch") and fetch it to find ONE true, specific hook (what they build, their product, a recent post). Public pages only; if the fetch fails, work with what you have — keep company claims generic and the hook honest and role-based rather than fabricated.\n\n` +
    `# Grounding step (mandatory)\nRead "${KB}/06-outreach-angles.md" and pick the recipient-type template + proof points that fit this lead. If you cite a project in detail, check it in "${KB}/04-projects.md". Voice rules live in "${KB}/05-voice-and-content.md" — follow the Do's/Don'ts.\n\n` +
    `# Message rules\n- Open with something specific and TRUE about the recipient, from the context/sourceUrl only. Never "I came across your profile".\n- Them first; connect to what Akshat wants briefly and honestly; exactly ONE low-friction ask.\n- Concise, human, plain. No corporate filler, no hype, no over-flattery, no em-dashes as a crutch, no generic AI phrasing.\n- NEVER invent facts about the recipient or about Akshat. Every claim about Akshat must be traceable to the knowledge base; every claim about the recipient to the lead context/sourceUrl.\n- ${'${'}CHANNEL${'}'}: ${'' /* channel rule injected below */}` +
    (CHANNEL_RULES[lead.channel] || CHANNEL_RULES.other) +
    (lead.channel === 'email' && profile.signature ? `\n- Sign off as:\n${profile.signature}` : '') +
    `\n\nReturn angle, subject (empty string for DMs), message.`,
    { label: `draft:${(lead.name || lead.id || '?').slice(0, 24)}`, phase: 'Draft', effort: 'high', schema: DRAFT_SCHEMA }
  ),
  // Stage 2: adversarial grounding verification
  (draft, lead) => draft && agent(
    `You are a skeptical fact-checker for an outreach message written AS Akshat Darshi. Your job: catch fabrication before a human sends this.\n\n` +
    `# Message under test\nANGLE: ${draft.angle}\nSUBJECT: ${draft.subject}\nMESSAGE:\n"""\n${draft.message}\n"""\n\n` +
    `# Sources of truth\n- Claims about the RECIPIENT must trace to this lead record (context/sourceUrl): ${JSON.stringify(lead)}\n- Claims about AKSHAT must trace to his knowledge base: Grep/Read files under "${KB}" (01-profile.md, 02-experience.md, 03-skills.md, 04-projects.md, projects.json).\n\n` +
    `# Procedure\n1. Decompose the message into atomic factual claims (skip pure opinions/asks, mark them "opinion").\n2. Verify each: find the supporting line (cite file or context snippet). Numbers, role titles, company names, project metrics must match EXACTLY — close-but-wrong = ungrounded.\n3. If ANY claim is ungrounded: minimally rewrite the message to fix it (replace with a grounded claim or generalize honestly) while preserving voice, length limits (${(CHANNEL_RULES[lead.channel] || CHANNEL_RULES.other)}), and the single ask. Otherwise finalMessage = the original, unchanged.\n4. Also enforce: no em-dash crutch, exactly one ask, no "I hope this finds you well"-class filler. Fix if violated.\n\nReturn grounded, the claims table, finalAngle/finalSubject/finalMessage, and a one-line audit note.`,
    { label: `verify:${(lead.name || lead.id || '?').slice(0, 24)}`, phase: 'Draft', effort: 'medium', schema: VERIFY_SCHEMA }
  ).then(v => v && { lead, verified: v })
)
const done = results.filter(Boolean)
log(`${done.length}/${leads.length} drafts verified`)
if (!done.length) return { updated: 0, message: 'All draft attempts failed — check the journal.' }

// ---------- Phase 3: Save (single writer, barrier justified) ----------
phase('Save')
const SAVE_SCHEMA = {
  type: 'object',
  properties: {
    updated: { type: 'number' },
    leads: { type: 'array', items: { type: 'string' } },
    verificationSummary: { type: 'string' },
  },
  required: ['updated', 'leads', 'verificationSummary'],
  additionalProperties: false,
}
const payload = done.map(d => ({
  leadId: d.lead.id,
  leadName: d.lead.name,
  angle: d.verified.finalAngle,
  subject: d.verified.finalSubject,
  message: d.verified.finalMessage,
  grounded: d.verified.grounded,
  notes: d.verified.notes,
}))
const saved = await agent(
  `Append these verified drafts into the Overture store at "${DB}". Use ONE python script via Bash (utf-8, atomic):\n` +
  `1. json.load the db. 2. For each item in the payload below, find the lead by id ("leadId") in db["leads"]; append to its "drafts" array an object {id: str(uuid.uuid4()), angle, subject, message, originalMessage: message (identical snapshot — it marks the as-generated text before any human edit), model: "claude-code/overture-draft", createdAt: datetime.now(timezone.utc).isoformat(), grounded: <payload grounded>, verificationNotes: <payload notes>}; if the lead's status is "new" set it to "drafted"; set its updatedAt to the same ISO timestamp. 3. Write to a temp file in the same dir then os.replace onto the db path (atomic). 4. Also append ONE line per saved draft to "${BASE}/data/events.jsonl" (create if missing): {"ts": <same ISO>, "type": "draft_generated", "leadId": ..., "draftId": ..., "model": "claude-code/overture-draft", "channel": <lead channel>, "grounded": ..., "source": "workflow"}. 5. Re-read the db and print each updated lead's name, status, and draft count to verify.\n` +
  `Do not modify anything else in the file. If a leadId is missing, skip it and report it.\n\nPAYLOAD:\n${JSON.stringify(payload)}\n\n` +
  `Return updated (count), leads (names), and a one-line verificationSummary that mentions any lead whose draft was rewritten by the fact-checker (grounded=false items in the payload were rewritten before you received them; just summarize the "notes").`,
  { label: 'save-db', phase: 'Save', effort: 'low', schema: SAVE_SCHEMA }
)

return {
  updated: saved ? saved.updated : 0,
  leads: saved ? saved.leads : [],
  verification: payload.map(p => ({ lead: p.leadName, grounded: p.grounded, notes: p.notes })),
  next: 'Refresh the Overture UI (/leads) to review, edit, and copy the drafts. Statuses moved new→drafted.',
}
