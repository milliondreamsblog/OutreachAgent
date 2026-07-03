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
  Send,
  Clock,
  Reply,
  ShieldCheck,
  ShieldAlert,
} from "lucide-react";
import {
  STATUSES,
  REPLY_SENTIMENTS,
  type Lead,
  type ReplySentiment,
  type Status,
  followUpDue,
  latestDraft,
} from "@/lib/types";
import { editRatio } from "@/lib/edits";
import { CHANNEL_META, StatusBadge } from "@/components/meta";
import { Btn, inputCls } from "@/components/ui";
import {
  deleteLeadAction,
  generateDraftAction,
  logReplyAction,
  saveDraftEditAction,
  setStatusAction,
  snoozeFollowUpAction,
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
  const [busy, setBusy] = useState<
    null | "gen" | "save" | "status" | "delete" | "reply" | "snooze"
  >(null);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [showContext, setShowContext] = useState(false);

  const [editing, setEditing] = useState(false);
  const [editSubject, setEditSubject] = useState("");
  const [editMessage, setEditMessage] = useState("");

  const [replying, setReplying] = useState(false);
  const [replyText, setReplyText] = useState("");
  const [replySentiment, setReplySentiment] =
    useState<ReplySentiment>("positive");

  const dueForFollowUp = followUpDue(lead);
  const edited =
    draft?.originalMessage != null && draft.message !== draft.originalMessage;
  const editedPct = edited
    ? Math.round(editRatio(draft!.originalMessage!, draft!.message) * 100)
    : 0;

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

  function saveReply() {
    run("reply", async () => {
      const res = await logReplyAction(lead.id, replyText, replySentiment);
      if (res.ok) {
        setReplying(false);
        setReplyText("");
      } else setError(res.error);
    });
  }

  function snooze() {
    run("snooze", async () => {
      await snoozeFollowUpAction(lead.id, 3);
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
        <div className="flex shrink-0 items-center gap-1.5">
          {dueForFollowUp && (
            <span className="flex items-center gap-1 rounded-full border border-amber-400/30 bg-amber-400/10 px-2 py-0.5 text-[11px] font-medium text-amber-400">
              <Clock className="size-3" />
              follow-up due
            </span>
          )}
          <StatusBadge status={lead.status} />
        </div>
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

            {draft.verificationNotes && (
              <div
                className={`flex items-start gap-2 rounded-lg px-3 py-2 text-xs ${
                  draft.grounded === false
                    ? "bg-amber-400/10 text-amber-400"
                    : "bg-emerald-400/10 text-emerald-400"
                }`}
              >
                {draft.grounded === false ? (
                  <ShieldAlert className="mt-0.5 size-3.5 shrink-0" />
                ) : (
                  <ShieldCheck className="mt-0.5 size-3.5 shrink-0" />
                )}
                <span>
                  <span className="font-medium">
                    {draft.grounded === false
                      ? "Claims fixed by verifier: "
                      : "Claims verified: "}
                  </span>
                  {draft.verificationNotes}
                </span>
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
                  {lead.status === "approved" && (
                    <Btn
                      size="sm"
                      onClick={() => changeStatus("sent")}
                      loading={busy === "status"}
                    >
                      <Send className="size-3.5" />
                      Mark sent
                    </Btn>
                  )}
                  {lead.drafts.length > 1 && (
                    <span className="text-xs text-subtle">
                      v{lead.drafts.length}
                    </span>
                  )}
                  {edited && (
                    <span
                      className="text-xs text-subtle"
                      title="How far the sent text drifted from what was generated"
                    >
                      edited {editedPct}%
                    </span>
                  )}
                </>
              )}
            </div>
          </div>
        )}
      </div>

      {/* reply tracking */}
      {lead.status === "sent" && (
        <div className="mt-4">
          {replying ? (
            <div className="space-y-2 rounded-xl border border-line bg-surface-2/40 p-3">
              <textarea
                className={`${inputCls} min-h-24 resize-y font-sans`}
                value={replyText}
                onChange={(e) => setReplyText(e.target.value)}
                placeholder="Paste their reply here, verbatim…"
              />
              <div className="flex flex-wrap items-center gap-2">
                <select
                  value={replySentiment}
                  onChange={(e) =>
                    setReplySentiment(e.target.value as ReplySentiment)
                  }
                  className="rounded-lg border border-line bg-surface-2 px-2 py-1 text-xs text-fg outline-none focus:border-accent/60"
                >
                  {REPLY_SENTIMENTS.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
                <Btn size="sm" onClick={saveReply} loading={busy === "reply"}>
                  <Save className="size-3.5" />
                  Log reply
                </Btn>
                <Btn
                  size="sm"
                  variant="subtle"
                  onClick={() => setReplying(false)}
                >
                  <X className="size-3.5" />
                  Cancel
                </Btn>
              </div>
            </div>
          ) : (
            <div className="flex flex-wrap items-center gap-2">
              <Btn size="sm" variant="ghost" onClick={() => setReplying(true)}>
                <Reply className="size-3.5" />
                They replied
              </Btn>
              {dueForFollowUp && (
                <Btn
                  size="sm"
                  variant="ghost"
                  onClick={snooze}
                  loading={busy === "snooze"}
                >
                  <Clock className="size-3.5" />
                  Snooze +3d
                </Btn>
              )}
            </div>
          )}
        </div>
      )}

      {lead.status === "replied" && lead.replyText && (
        <div className="mt-4 rounded-xl border border-emerald-400/25 bg-emerald-400/5 p-3 text-sm">
          <div className="mb-1 flex items-center gap-1.5 text-xs font-medium text-emerald-400">
            <Reply className="size-3.5" />
            Reply logged
            {lead.replySentiment && (
              <span className="rounded-full bg-emerald-400/15 px-1.5 py-0.5 text-[10px]">
                {lead.replySentiment}
              </span>
            )}
          </div>
          <p className="whitespace-pre-wrap text-muted">{lead.replyText}</p>
        </div>
      )}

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
