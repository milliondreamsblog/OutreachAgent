import Anthropic from "@anthropic-ai/sdk";
import { randomUUID } from "node:crypto";
import { buildSystemPrompt, buildUserPrompt, DRAFT_SCHEMA } from "./prompt";
import type { Draft, Lead, VoiceProfile } from "./types";

// Default to the most capable model. Override with OUTREACH_MODEL if desired.
export const MODEL = process.env.OUTREACH_MODEL || "claude-opus-4-8";

export class MissingApiKeyError extends Error {
  constructor() {
    super(
      "ANTHROPIC_API_KEY is not set. Add it to .env.local (see .env.local.example) and restart the dev server.",
    );
    this.name = "MissingApiKeyError";
  }
}

function getClient(): Anthropic {
  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) throw new MissingApiKeyError();
  return new Anthropic({ apiKey });
}

interface DraftPayload {
  angle: string;
  subject: string;
  message: string;
}

// Lenient parse: structured output should already be clean JSON, but strip any
// stray code fences / prose just in case.
function parsePayload(raw: string): DraftPayload {
  let text = raw.trim();
  const fence = text.match(/```(?:json)?\s*([\s\S]*?)```/i);
  if (fence) text = fence[1].trim();
  if (!text.startsWith("{")) {
    const start = text.indexOf("{");
    const end = text.lastIndexOf("}");
    if (start !== -1 && end !== -1) text = text.slice(start, end + 1);
  }
  const obj = JSON.parse(text) as Partial<DraftPayload>;
  return {
    angle: typeof obj.angle === "string" ? obj.angle : "",
    subject: typeof obj.subject === "string" ? obj.subject : "",
    message: typeof obj.message === "string" ? obj.message : "",
  };
}

export async function generateDraft(
  lead: Lead,
  profile: VoiceProfile,
): Promise<Draft> {
  const client = getClient();

  const response = await client.messages.create({
    model: MODEL,
    max_tokens: 4000,
    thinking: { type: "adaptive" },
    system: buildSystemPrompt(profile),
    output_config: {
      effort: "medium",
      format: {
        type: "json_schema",
        schema: DRAFT_SCHEMA as unknown as { [key: string]: unknown },
      },
    },
    messages: [{ role: "user", content: buildUserPrompt(lead, profile) }],
  });

  if (response.stop_reason === "refusal") {
    throw new Error("The model declined to draft this message.");
  }

  const textBlock = response.content.find((b) => b.type === "text");
  const raw = textBlock && "text" in textBlock ? textBlock.text : "";
  if (!raw.trim()) {
    throw new Error(
      response.stop_reason === "max_tokens"
        ? "The draft was cut off before completing. Try again."
        : "The model returned an empty response.",
    );
  }

  let payload: DraftPayload;
  try {
    payload = parsePayload(raw);
  } catch {
    throw new Error("Could not parse the model's response. Try regenerating.");
  }

  if (!payload.message.trim()) {
    throw new Error("The model returned an empty message. Try regenerating.");
  }

  return {
    id: randomUUID(),
    angle: payload.angle.trim(),
    subject: payload.subject.trim(),
    message: payload.message.trim(),
    model: MODEL,
    createdAt: new Date().toISOString(),
  };
}
