import Link from "next/link";
import { ArrowRight, Plus, Sparkles, UserCircle } from "lucide-react";
import { getLeads, getProfile } from "@/lib/store";
import { STATUSES, profileIsReady, latestDraft } from "@/lib/types";
import { STATUS_META, StatusBadge, CHANNEL_META } from "@/components/meta";

export const dynamic = "force-dynamic";

export default async function Dashboard() {
  const [leads, profile] = await Promise.all([getLeads(), getProfile()]);
  const ready = profileIsReady(profile);

  const counts: Record<string, number> = {};
  for (const s of STATUSES) counts[s] = 0;
  for (const l of leads) counts[l.status]++;

  const pipeline = (["new", "drafted", "approved", "sent", "replied"] as const)
    .map((s) => ({ s, n: counts[s] }));

  const recent = leads.slice(0, 5);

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
