export const STATUSES = [
  "new",
  "drafted",
  "approved",
  "sent",
  "replied",
  "archived",
] as const;

export type Status = (typeof STATUSES)[number];

export const CHANNELS = ["email", "linkedin", "x", "other"] as const;
export type Channel = (typeof CHANNELS)[number];

export interface Draft {
  id: string;
  angle: string; // the personalization hook the message leans on
  subject: string; // used for email; empty for DMs
  message: string; // the editable/final text (what actually gets sent)
  model: string;
  createdAt: string;
  originalMessage?: string; // snapshot as generated, before any human edit — edit distance lives here
  grounded?: boolean; // claim-verification result from the workflow engine
  verificationNotes?: string; // one-line audit note from the verifier
}

export const REPLY_SENTIMENTS = ["positive", "neutral", "negative"] as const;
export type ReplySentiment = (typeof REPLY_SENTIMENTS)[number];

export interface Lead {
  id: string;
  name: string;
  company: string;
  role: string;
  channel: Channel;
  sourceUrl: string; // linkedin / x / web link
  context: string; // raw notes: what they build, recent posts, why reach out
  status: Status;
  drafts: Draft[]; // history; latest is the last element
  nextActionAt?: string; // ISO; follow-up due date, set when the lead is marked sent
  replyText?: string; // pasted reply, verbatim
  replySentiment?: ReplySentiment;
  createdAt: string;
  updatedAt: string;
}

// Days after sending before a follow-up is due.
export const FOLLOW_UP_DAYS = 4;

export function followUpDue(lead: Lead, now: Date = new Date()): boolean {
  return (
    lead.status === "sent" &&
    Boolean(lead.nextActionAt) &&
    new Date(lead.nextActionAt as string).getTime() <= now.getTime()
  );
}

export interface VoiceProfile {
  name: string;
  headline: string; // one-line "who you are"
  background: string; // what you've built / relevant proof
  lookingFor: string; // the opportunities you want
  tone: string; // voice description + do's and don'ts
  writingSample: string; // a paste of your own writing to mimic
  links: string; // portfolio / github / linkedin, freeform
  signature: string; // how you sign off
}

export interface DB {
  profile: VoiceProfile;
  leads: Lead[];
}

export const EMPTY_PROFILE: VoiceProfile = {
  name: "",
  headline: "",
  background: "",
  lookingFor: "",
  tone: "",
  writingSample: "",
  links: "",
  signature: "",
};

export function latestDraft(lead: Lead): Draft | undefined {
  return lead.drafts[lead.drafts.length - 1];
}

export function profileIsReady(p: VoiceProfile): boolean {
  return Boolean(p.name.trim() && p.background.trim() && p.lookingFor.trim());
}
