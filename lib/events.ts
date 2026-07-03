import { promises as fs } from "node:fs";
import path from "node:path";

// Append-only research log (data/events.jsonl). Every draft, edit, send, and
// reply lands here so the evaluation chapter — approval rates, edit distance,
// reply outcomes — can be regenerated from raw events at any time.
// Logging must NEVER break a user action, so failures are swallowed.

const EVENTS_FILE = path.join(process.cwd(), "data", "events.jsonl");

export type OutreachEventType =
  | "lead_created"
  | "lead_deleted"
  | "draft_generated"
  | "draft_edited"
  | "status_changed"
  | "sent"
  | "reply_logged"
  | "follow_up_snoozed";

export async function logEvent(
  type: OutreachEventType,
  leadId: string,
  data: Record<string, unknown> = {},
): Promise<void> {
  try {
    await fs.mkdir(path.dirname(EVENTS_FILE), { recursive: true });
    const line = JSON.stringify({
      ts: new Date().toISOString(),
      type,
      leadId,
      ...data,
    });
    await fs.appendFile(EVENTS_FILE, line + "\n", "utf8");
  } catch {
    // research logging must never take the product down with it
  }
}
