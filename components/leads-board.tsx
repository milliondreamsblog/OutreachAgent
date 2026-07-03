"use client";

import { useMemo, useState } from "react";
import { Inbox } from "lucide-react";
import { STATUSES, type Lead, type Status } from "@/lib/types";
import { STATUS_META } from "@/components/meta";
import { LeadCard } from "@/components/lead-card";

type Filter = "all" | Status;

export function LeadsBoard({
  leads,
  profileReady,
}: {
  leads: Lead[];
  profileReady: boolean;
}) {
  const [filter, setFilter] = useState<Filter>("all");

  const counts = useMemo(() => {
    const c: Record<string, number> = { all: leads.length };
    for (const s of STATUSES) c[s] = 0;
    for (const l of leads) c[l.status]++;
    return c;
  }, [leads]);

  const visible =
    filter === "all" ? leads : leads.filter((l) => l.status === filter);

  const tabs: Filter[] = [
    "all",
    ...STATUSES.filter((s) => counts[s] > 0),
  ];

  return (
    <div className="space-y-5">
      {leads.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {tabs.map((t) => {
            const active = filter === t;
            const label = t === "all" ? "All" : STATUS_META[t].label;
            return (
              <button
                key={t}
                onClick={() => setFilter(t)}
                className={`rounded-full border px-3 py-1 text-sm transition-colors ${
                  active
                    ? "border-accent/40 bg-accent/10 text-accent"
                    : "border-line bg-surface text-muted hover:text-fg"
                }`}
              >
                {label}
                <span className="ml-1.5 text-xs opacity-70">{counts[t]}</span>
              </button>
            );
          })}
        </div>
      )}

      {leads.length === 0 ? (
        <div className="card grid place-items-center p-12 text-center">
          <Inbox className="mb-3 size-8 text-subtle" />
          <p className="font-medium">No leads yet</p>
          <p className="mt-1 text-sm text-muted">
            Add someone above, then generate a message in your voice.
          </p>
        </div>
      ) : visible.length === 0 ? (
        <p className="py-8 text-center text-sm text-muted">
          Nothing in this stage.
        </p>
      ) : (
        <div className="space-y-4">
          {visible.map((lead) => (
            <LeadCard key={lead.id} lead={lead} profileReady={profileReady} />
          ))}
        </div>
      )}
    </div>
  );
}
