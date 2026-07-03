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
import {
  type Channel,
  type Draft,
  type Status,
  type VoiceProfile,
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
  await createLead({
    name: input.name.trim(),
    company: input.company.trim(),
    role: input.role.trim(),
    channel: input.channel,
    sourceUrl: input.sourceUrl.trim(),
    context: input.context.trim(),
  });
  revalidateAll();
  return { ok: true };
}

export async function setStatusAction(
  id: string,
  status: Status,
): Promise<Result> {
  await updateLead(id, { status });
  revalidateAll();
  return { ok: true };
}

export async function deleteLeadAction(id: string): Promise<Result> {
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

  await updateLead(id, {
    drafts: [...lead.drafts, draft],
    status: lead.status === "new" ? "drafted" : lead.status,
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
  const drafts = lead.drafts.map((d) =>
    d.id === draftId
      ? { ...d, subject: patch.subject.trim(), message: patch.message.trim() }
      : d,
  );
  await updateLead(leadId, { drafts });
  revalidateAll();
  return { ok: true };
}
