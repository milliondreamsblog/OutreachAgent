"use client";

import Link from "next/link";
import { useState, useTransition } from "react";
import {
  Sparkles,
  RefreshCw,
  Copy,
  Check,
  Trash2,
  Pencil,
  Save,
  ExternalLink,
  X,
} from "lucide-react";
import {
  STATUSES,
  type Lead,
  type Status,
  latestDraft,
} from "@/lib/types";
import { CHANNEL_META, StatusBadge } from "@/components/meta";
import { Btn, inputCls } from "@/components/ui";
import {
  deleteLeadAction,
  generateDraftAction,
  saveDraftEditAction,
  setStatusAction,
} from "@/app/actions";

export function LeadCard({
  lead,
  profileReady,
}: {
  lead: Lead;
  profileReady: boolean;
}) {
  const draft = latestDraft(lead);
  const channel = CHANNEL_META[lead.channel];
  const ChannelIcon = channel.icon;

  const [pending, startTransition] = useTransition();
  const [busy, setBusy] = useState<null | "gen" | "save" | "status" | "delete">(
    null,
  );
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [showContext, setShowContext] = useState(false);

  const [editing, setEditing] = useState(false);
  const [editSubject, setEditSubject] = useState("");
  const [editMessage, setEditMessage] = useState("");

  function run(kind: NonNullable<typeof busy>, fn: () => Promise<void>) {
    setBusy(kind);
    setError(null);
    startTransition(async () => {
      await fn();
      setBusy(null);
    });
  }

  function generate() {
    run("gen", async () => {
      const res = await generateDraftAction(lead.id);
      if (!res.ok) setError(res.error);
    });
  }

  function startEdit() {
    if (!draft) return;
    setEditSubject(draft.subject);
    setEditMessage(draft.message);
    setEditing(true);
  }

  function saveEdit() {
    if (!draft) return;
    run("save", async () => {
      const res = await saveDraftEditAction(lead.id, draft.id, {
        subject: editSubject,
        message: editMessage,
      });
      if (res.ok) setEditing(false);
      else setError(res.error);
    });
  }

  function changeStatus(status: Status) {
    run("status", async () => {
      await setStatusAction(lead.id, status);
    });
  }

  function remove() {
    if (
      !window.confirm(
        `Delete ${lead.name || "this lead"}? This can't be undone.`,
      )
    )
      return;
    run("delete", async () => {
      await deleteLeadAction(lead.id);
    });
  }

  async function copy() {
    if (!draft) return;
    const text =
      lead.channel === "email" && draft.subject
        ? `Subject: ${draft.subject}\n\n${draft.message}`
        : draft.message;
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  }

  const subtitle = [lead.role, lead.company].filter(Boolean).join(" · ");

  return (
    <div className="card p-5">
      {/* header */}
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <h3 className="truncate text-base font-semibold">
              {lead.name || "Untitled lead"}
            </h3>
          </div>
          <div className="mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-muted">
            {subtitle && <span className="truncate">{subtitle}</span>}
            <span className="flex items-center gap-1 text-subtle">
              <ChannelIcon className="size-3.5" />
              {channel.label}
            </span>
            {lead.sourceUrl && (
              <a
                href={
                  lead.sourceUrl.startsWith("http")
                    ? lead.sourceUrl
                    : `https://${lead.sourceUrl}`
                }
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1 text-subtle hover:text-accent"
              >
                <ExternalLink className="size-3.5" />
                source
              </a>
            )}
          </div>
        </div>
        <StatusBadge status={lead.status} />
      </div>

      {/* context */}
      {lead.context && (
        <button
          type="button"
          onClick={() => setShowContext((s) => !s)}
          className="mt-3 block w-full text-left"
        >
          <p
            className={`text-sm text-muted whitespace-pre-wrap ${
              showContext ? "" : "line-clamp-2"
            }`}
          >
            <span className="text-subtle">Context: </span>
            {lead.context}
          </p>
        </button>
      )}

      {/* draft */}
      <div className="mt-4">
        {!draft && (
          <div className="rounded-xl border border-dashed border-line bg-surface-2/40 p-5 text-center">
            {profileReady ? (
              <>
                <p className="mb-3 text-sm text-muted">
                  No draft yet. Generate a message in your voice.
                </p>
                <Btn onClick={generate} loading={busy === "gen"}>
                  <Sparkles className="size-4" />
                  Generate draft
                </Btn>
              </>
            ) : (
              <p className="text-sm text-muted">
                Set up your{" "}
                <Link href="/profile" className="text-accent hover:underline">
                  voice profile
                </Link>{" "}
                to generate drafts.
              </p>
            )}
          </div>
        )}

        {draft && (
          <div className="space-y-3">
            {draft.angle && (
              <div className="flex items-start gap-2 rounded-lg bg-accent/10 px-3 py-2 text-xs text-accent">
                <Sparkles className="mt-0.5 size-3.5 shrink-0" />
                <span>{draft.angle}</span>
              </div>
            )}

            {editing ? (
              <div className="space-y-2">
                {lead.channel === "email" && (
                  <input
                    className={inputCls}
                    value={editSubject}
                    onChange={(e) => setEditSubject(e.target.value)}
                    placeholder="Subject"
                  />
                )}
                <textarea
                  className={`${inputCls} min-h-40 resize-y font-sans`}
                  value={editMessage}
                  onChange={(e) => setEditMessage(e.target.value)}
                />
              </div>
            ) : (
              <div className="rounded-xl border border-line bg-surface-2/50 p-4 text-sm leading-relaxed">
                {lead.channel === "email" && draft.subject && (
                  <p className="mb-2 border-b border-line/70 pb-2 font-medium">
                    {draft.subject}
                  </p>
                )}
                <p className="whitespace-pre-wrap">{draft.message}</p>
              </div>
            )}

            {/* draft actions */}
            <div className="flex flex-wrap items-center gap-2">
              {editing ? (
                <>
                  <Btn size="sm" onClick={saveEdit} loading={busy === "save"}>
                    <Save className="size-3.5" />
                    Save
                  </Btn>
                  <Btn
                    size="sm"
                    variant="subtle"
                    onClick={() => setEditing(false)}
                  >
                    <X className="size-3.5" />
                    Cancel
                  </Btn>
                </>
              ) : (
                <>
                  <Btn size="sm" variant="ghost" onClick={copy}>
                    {copied ? (
                      <Check className="size-3.5 text-emerald-400" />
                    ) : (
                      <Copy className="size-3.5" />
                    )}
                    {copied ? "Copied" : "Copy"}
                  </Btn>
                  <Btn size="sm" variant="ghost" onClick={startEdit}>
                    <Pencil className="size-3.5" />
                    Edit
                  </Btn>
                  <Btn
                    size="sm"
                    variant="ghost"
                    onClick={generate}
                    loading={busy === "gen"}
                  >
                    <RefreshCw className="size-3.5" />
                    Regenerate
                  </Btn>
                  {lead.drafts.length > 1 && (
                    <span className="text-xs text-subtle">
                      v{lead.drafts.length}
                    </span>
                  )}
                </>
              )}
            </div>
          </div>
        )}
      </div>

      {error && <p className="mt-3 text-sm text-red-400">{error}</p>}

      {/* footer */}
      <div className="mt-4 flex items-center justify-between gap-3 border-t border-line/60 pt-3">
        <label className="flex items-center gap-2 text-xs text-subtle">
          Status
          <select
            value={lead.status}
            disabled={pending}
            onChange={(e) => changeStatus(e.target.value as Status)}
            className="rounded-lg border border-line bg-surface-2 px-2 py-1 text-xs text-fg outline-none focus:border-accent/60"
          >
            {STATUSES.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </label>
        <Btn
          size="sm"
          variant="subtle"
          onClick={remove}
          loading={busy === "delete"}
          aria-label="Delete lead"
        >
          <Trash2 className="size-3.5" />
        </Btn>
      </div>
    </div>
  );
}
