import { promises as fs } from "node:fs";
import path from "node:path";
import { randomUUID } from "node:crypto";
import {
  type DB,
  type Lead,
  type VoiceProfile,
  EMPTY_PROFILE,
} from "./types";

// Single-file JSON store. Fine for a single-user local tool: private, no
// external services, zero native deps. Swap for a real DB if this ever goes
// multi-user or gets hosted.

const DATA_DIR = path.join(process.cwd(), "data");
const DB_FILE = path.join(DATA_DIR, "db.json");

const EMPTY_DB: DB = { profile: EMPTY_PROFILE, leads: [] };

// Serialize writes so two overlapping server actions can't clobber the file.
let writeChain: Promise<unknown> = Promise.resolve();

async function ensureDir() {
  await fs.mkdir(DATA_DIR, { recursive: true });
}

export async function readDB(): Promise<DB> {
  try {
    const raw = await fs.readFile(DB_FILE, "utf8");
    const parsed = JSON.parse(raw) as Partial<DB>;
    return {
      profile: { ...EMPTY_PROFILE, ...(parsed.profile ?? {}) },
      leads: Array.isArray(parsed.leads) ? parsed.leads : [],
    };
  } catch (err: unknown) {
    if ((err as NodeJS.ErrnoException).code === "ENOENT") return { ...EMPTY_DB };
    throw err;
  }
}

async function writeDBNow(db: DB): Promise<void> {
  await ensureDir();
  // Atomic write: temp file then rename, so a crash can't leave a half file.
  const tmp = path.join(DATA_DIR, `.db.${randomUUID()}.tmp`);
  await fs.writeFile(tmp, JSON.stringify(db, null, 2), "utf8");
  await fs.rename(tmp, DB_FILE);
}

async function mutate<T>(fn: (db: DB) => T | Promise<T>): Promise<T> {
  const run = writeChain.then(async () => {
    const db = await readDB();
    const result = await fn(db);
    await writeDBNow(db);
    return result;
  });
  // keep the chain alive even if this mutation throws
  writeChain = run.then(
    () => undefined,
    () => undefined,
  );
  return run;
}

export async function getProfile(): Promise<VoiceProfile> {
  return (await readDB()).profile;
}

export async function saveProfile(profile: VoiceProfile): Promise<void> {
  await mutate((db) => {
    db.profile = profile;
  });
}

export async function getLeads(): Promise<Lead[]> {
  const { leads } = await readDB();
  return [...leads].sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
}

export async function getLead(id: string): Promise<Lead | undefined> {
  return (await readDB()).leads.find((l) => l.id === id);
}

export async function createLead(
  input: Omit<Lead, "id" | "drafts" | "status" | "createdAt" | "updatedAt">,
): Promise<Lead> {
  const now = new Date().toISOString();
  const lead: Lead = {
    id: randomUUID(),
    ...input,
    status: "new",
    drafts: [],
    createdAt: now,
    updatedAt: now,
  };
  await mutate((db) => {
    db.leads.push(lead);
  });
  return lead;
}

export async function updateLead(
  id: string,
  patch: Partial<Omit<Lead, "id" | "createdAt">>,
): Promise<Lead | undefined> {
  return mutate((db) => {
    const lead = db.leads.find((l) => l.id === id);
    if (!lead) return undefined;
    Object.assign(lead, patch, { updatedAt: new Date().toISOString() });
    return lead;
  });
}

export async function deleteLead(id: string): Promise<void> {
  await mutate((db) => {
    db.leads = db.leads.filter((l) => l.id !== id);
  });
}
