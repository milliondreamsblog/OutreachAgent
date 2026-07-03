"use server";

import { revalidatePath } from "next/cache";
import {
  createLead,
  deleteLead,
  getLead,
  getProfile,
  saveProfile,
  updateLead,
} from "@/lib/store";
import { generateDraft } from "@/lib/ai";
import { logEvent } from "@/lib/events";
import { editRatio } from "@/lib/edits";
import {
  type Channel,
  type Draft,
  type ReplySentiment,
  type Status,
  type VoiceProfile,
  FOLLOW_UP_DAYS,
  latestDraft,
  profileIsReady,
} from "@/lib/types";

type Result<T = undefined> =
  | ({ ok: true } & (T extends undefined ? object : { data: T }))
  | { ok: false; error: string };

function revalidateAll() {
  revalidatePath("/");
  revalidatePath("/leads");
  revalidatePath("/profile");
}

export async function saveProfileAction(
  profile: VoiceProfile,
): Promise<Result> {
  if (!profile.name.trim()) {
    return { ok: false, error: "Your name is required." };
  }
  await saveProfile(profile);
  revalidateAll();
  return { ok: true };
}

export interface NewLeadInput {
  name: string;
  company: string;
  role: string;
  channel: Channel;
  sourceUrl: string;
  context: string;
}

export async function addLeadAction(input: NewLeadInput): Promise<Result> {
  if (!input.name.trim()) {
    return { ok: false, error: "A name is required to add a lead." };
  }
  const lead = await createLead({
    name: input.name.trim(),
    company: input.company.trim(),
    role: input.role.trim(),
    channel: input.channel,
    sourceUrl: input.sourceUrl.trim(),
    context: input.context.trim(),
  });
  await logEvent("lead_created", lead.id, {
    channel: lead.channel,
    hasSourceUrl: Boolean(lead.sourceUrl),
    contextChars: lead.context.length,
  });
  revalidateAll();
  return { ok: true };
}

export async function setStatusAction(
  id: string,
  status: Status,
): Promise<Result> {
  const lead = await getLead(id);
  if (!lead) return { ok: false, error: "Lead not found." };

  const patch: { status: Status; nextActionAt?: string } = { status };

  if (status === "sent" && lead.status !== "sent") {
    // Sending starts the follow-up clock and logs the edit-distance datum:
    // how far the sent text drifted from what the system generated.
    patch.nextActionAt = new Date(
      Date.now() + FOLLOW_UP_DAYS * 24 * 60 * 60 * 1000,
    ).toISOString();
    const draft = latestDraft(lead);
    await logEvent("sent", id, {
      draftId: draft?.id ?? null,
      channel: lead.channel,
      editRatio:
        draft?.originalMessage != null
          ? editRatio(draft.originalMessage, draft.message)
          : null,
      grounded: draft?.grounded ?? null,
    });
  } else if (status !== lead.status) {
    await logEvent("status_changed", id, { from: lead.status, to: status });
  }

  await updateLead(id, patch);
  revalidateAll();
  return { ok: true };
}

export async function logReplyAction(
  id: string,
  replyText: string,
  sentiment: ReplySentiment,
): Promise<Result> {
  const lead = await getLead(id);
  if (!lead) return { ok: false, error: "Lead not found." };
  if (!replyText.trim()) {
    return { ok: false, error: "Paste the reply text first." };
  }
  await updateLead(id, {
    status: "replied",
    replyText: replyText.trim(),
    replySentiment: sentiment,
    nextActionAt: undefined,
  });
  await logEvent("reply_logged", id, {
    sentiment,
    replyChars: replyText.trim().length,
    channel: lead.channel,
    daysSinceUpdate: Math.round(
      (Date.now() - new Date(lead.updatedAt).getTime()) / (24 * 60 * 60 * 1000),
    ),
  });
  revalidateAll();
  return { ok: true };
}

export async function snoozeFollowUpAction(
  id: string,
  days = 3,
): Promise<Result> {
  const lead = await getLead(id);
  if (!lead) return { ok: false, error: "Lead not found." };
  const nextActionAt = new Date(
    Date.now() + days * 24 * 60 * 60 * 1000,
  ).toISOString();
  await updateLead(id, { nextActionAt });
  await logEvent("follow_up_snoozed", id, { days, nextActionAt });
  revalidateAll();
  return { ok: true };
}

export async function deleteLeadAction(id: string): Promise<Result> {
  await logEvent("lead_deleted", id);
  await deleteLead(id);
  revalidateAll();
  return { ok: true };
}

export async function generateDraftAction(
  id: string,
): Promise<Result<Draft>> {
  const lead = await getLead(id);
  if (!lead) return { ok: false, error: "Lead not found." };

  const profile = await getProfile();
  if (!profileIsReady(profile)) {
    return {
      ok: false,
      error:
        "Set up your voice profile first (name, background, and what you're looking for).",
    };
  }

  let draft: Draft;
  try {
    draft = await generateDraft(lead, profile);
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : "Failed to generate a draft.",
    };
  }

  // Snapshot the as-generated text so later human edits are measurable.
  draft = { ...draft, originalMessage: draft.message };

  await updateLead(id, {
    drafts: [...lead.drafts, draft],
    status: lead.status === "new" ? "drafted" : lead.status,
  });
  await logEvent("draft_generated", id, {
    draftId: draft.id,
    model: draft.model,
    channel: lead.channel,
    version: lead.drafts.length + 1,
  });
  revalidateAll();
  return { ok: true, data: draft };
}

export async function saveDraftEditAction(
  leadId: string,
  draftId: string,
  patch: { subject: string; message: string },
): Promise<Result> {
  const lead = await getLead(leadId);
  if (!lead) return { ok: false, error: "Lead not found." };
  const target = lead.drafts.find((d) => d.id === draftId);
  if (!target) return { ok: false, error: "Draft not found." };

  const drafts = lead.drafts.map((d) =>
    d.id === draftId
      ? { ...d, subject: patch.subject.trim(), message: patch.message.trim() }
      : d,
  );
  await updateLead(leadId, { drafts });
  await logEvent("draft_edited", leadId, {
    draftId,
    editRatio:
      target.originalMessage != null
        ? editRatio(target.originalMessage, patch.message.trim())
        : null,
  });
  revalidateAll();
  return { ok: true };
}
