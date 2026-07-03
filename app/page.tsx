import Link from "next/link";
import {
  ArrowRight,
  Clock,
  Plus,
  Send,
  Sparkles,
  UserCircle,
  Eye,
} from "lucide-react";
import { getLeads, getProfile } from "@/lib/store";
import {
  STATUSES,
  type Lead,
  followUpDue,
  profileIsReady,
  latestDraft,
} from "@/lib/types";
import { STATUS_META, StatusBadge, CHANNEL_META } from "@/components/meta";

export const dynamic = "force-dynamic";

function QueueColumn({
  title,
  icon,
  leads,
  emptyHint,
  accent,
}: {
  title: string;
  icon: React.ReactNode;
  leads: Lead[];
  emptyHint: string;
  accent: string;
}) {
  return (
    <div className="card p-4">
      <div className="mb-3 flex items-center justify-between">
        <span className={`flex items-center gap-1.5 text-xs font-medium ${accent}`}>
          {icon}
          {title}
        </span>
        <span className="text-sm font-semibold tabular-nums">{leads.length}</span>
      </div>
      {leads.length === 0 ? (
        <p className="text-xs text-subtle">{emptyHint}</p>
      ) : (
        <ul className="space-y-1.5">
          {leads.slice(0, 4).map((l) => (
            <li key={l.id}>
              <Link
                href="/leads"
                className="block truncate rounded-lg bg-surface-2/60 px-2.5 py-1.5 text-sm transition-colors hover:bg-surface-2"
              >
                {l.name || "Untitled lead"}
                {l.company && (
                  <span className="text-xs text-muted"> · {l.company}</span>
                )}
              </Link>
            </li>
          ))}
          {leads.length > 4 && (
            <li className="px-2.5 text-xs text-subtle">
              +{leads.length - 4} more
            </li>
          )}
        </ul>
      )}
    </div>
  );
}

export default async function Dashboard() {
  const [leads, profile] = await Promise.all([getLeads(), getProfile()]);
  const ready = profileIsReady(profile);

  const counts: Record<string, number> = {};
  for (const s of STATUSES) counts[s] = 0;
  for (const l of leads) counts[l.status]++;

  const pipeline = (["new", "drafted", "approved", "sent", "replied"] as const)
    .map((s) => ({ s, n: counts[s] }));

  const recent = leads.slice(0, 5);

  // today queue
  const now = new Date();
  const toReview = leads.filter((l) => l.status === "drafted");
  const toSend = leads.filter((l) => l.status === "approved");
  const followUps = leads.filter((l) => followUpDue(l, now));
  const hasQueue = toReview.length + toSend.length + followUps.length > 0;

  return (
    <div className="space-y-10">
      {/* hero */}
      <section className="card relative overflow-hidden p-8">
        <div className="relative z-10 max-w-xl">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/30 bg-accent/10 px-3 py-1 text-xs font-medium text-accent">
            <Sparkles className="size-3.5" />
            Outreach that sounds like you
          </span>
          <h1 className="mt-4 text-3xl font-semibold tracking-tight">
            {profile.name
              ? `Let's find your next opportunity, ${profile.name.split(" ")[0]}.`
              : "Turn cold contacts into conversations."}
          </h1>
          <p className="mt-2 text-muted">
            Add the people worth reaching, and Overture drafts a personalized
            message in your voice for each — you review, tweak, and send.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/leads"
              className="inline-flex items-center gap-2 rounded-lg bg-accent px-4 py-2 text-sm font-medium text-accent-fg transition-colors hover:bg-accent/90"
            >
              <Plus className="size-4" />
              Add a lead
            </Link>
            <Link
              href="/profile"
              className="inline-flex items-center gap-2 rounded-lg border border-line bg-surface-2 px-4 py-2 text-sm font-medium transition-colors hover:bg-surface"
            >
              <UserCircle className="size-4" />
              {ready ? "Edit your voice" : "Set up your voice"}
            </Link>
          </div>
        </div>
        <div className="pointer-events-none absolute -right-16 -top-16 size-64 rounded-full bg-accent/10 blur-3xl" />
      </section>

      {!ready && (
        <div className="rounded-xl border border-accent/25 bg-accent/10 px-4 py-3 text-sm text-accent">
          Start by setting up your{" "}
          <Link href="/profile" className="font-medium underline">
            voice profile
          </Link>{" "}
          — background and what you&apos;re looking for. Every draft is written
          from it.
        </div>
      )}

      {/* today queue */}
      {hasQueue && (
        <section>
          <h2 className="mb-3 text-sm font-medium text-muted">Today</h2>
          <div className="grid gap-3 sm:grid-cols-3">
            <QueueColumn
              title="Send today"
              icon={<Send className="size-3.5" />}
              leads={toSend}
              emptyHint="Nothing approved and waiting."
              accent="text-emerald-400"
            />
            <QueueColumn
              title="Follow-ups due"
              icon={<Clock className="size-3.5" />}
              leads={followUps}
              emptyHint="No follow-ups due — inbox zero."
              accent="text-amber-400"
            />
            <QueueColumn
              title="Review drafts"
              icon={<Eye className="size-3.5" />}
              leads={toReview}
              emptyHint="No drafts waiting for review."
              accent="text-accent"
            />
          </div>
        </section>
      )}

      {/* pipeline */}
      <section>
        <h2 className="mb-3 text-sm font-medium text-muted">Pipeline</h2>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
          {pipeline.map(({ s, n }) => (
            <div key={s} className="card p-4">
              <div className="text-2xl font-semibold tabular-nums">{n}</div>
              <div className="mt-1 flex items-center gap-1.5 text-xs text-muted">
                <span
                  className={`size-1.5 rounded-full ${STATUS_META[s].dot}`}
                />
                {STATUS_META[s].label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* recent */}
      <section>
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-sm font-medium text-muted">Recent leads</h2>
          <Link
            href="/leads"
            className="flex items-center gap-1 text-sm text-muted hover:text-accent"
          >
            View all
            <ArrowRight className="size-4" />
          </Link>
        </div>

        {recent.length === 0 ? (
          <div className="card grid place-items-center p-10 text-center">
            <p className="text-sm text-muted">
              No leads yet.{" "}
              <Link href="/leads" className="text-accent hover:underline">
                Add your first one.
              </Link>
            </p>
          </div>
        ) : (
          <ul className="card divide-y divide-line/60">
            {recent.map((lead) => {
              const ch = CHANNEL_META[lead.channel];
              const ChIcon = ch.icon;
              const hasDraft = Boolean(latestDraft(lead));
              const subtitle = [lead.role, lead.company]
                .filter(Boolean)
                .join(" · ");
              return (
                <li key={lead.id}>
                  <Link
                    href="/leads"
                    className="flex items-center gap-3 px-4 py-3 transition-colors hover:bg-surface-2/50"
                  >
                    <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-surface-2 text-subtle">
                      <ChIcon className="size-4" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm font-medium">
                        {lead.name || "Untitled lead"}
                      </span>
                      {subtitle && (
                        <span className="block truncate text-xs text-muted">
                          {subtitle}
                        </span>
                      )}
                    </span>
                    {hasDraft && (
                      <span className="hidden items-center gap-1 text-xs text-subtle sm:flex">
                        <Sparkles className="size-3.5" />
                        drafted
                      </span>
                    )}
                    <StatusBadge status={lead.status} />
                  </Link>
                </li>
              );
            })}
          </ul>
        )}
      </section>
    </div>
  );
}
