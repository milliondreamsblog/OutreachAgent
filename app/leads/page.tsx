import Link from "next/link";
import { getLeads, getProfile } from "@/lib/store";
import { profileIsReady } from "@/lib/types";
import { AddLeadForm } from "@/components/add-lead-form";
import { LeadsBoard } from "@/components/leads-board";

export const dynamic = "force-dynamic";

export default async function LeadsPage() {
  const [leads, profile] = await Promise.all([getLeads(), getProfile()]);
  const ready = profileIsReady(profile);

  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-2xl font-semibold tracking-tight">Leads</h1>
        <p className="mt-1 text-sm text-muted">
          Add people worth reaching, then draft a message in your voice for each.
        </p>
      </header>

      {!ready && (
        <div className="rounded-xl border border-accent/25 bg-accent/10 px-4 py-3 text-sm text-accent">
          Finish your{" "}
          <Link href="/profile" className="font-medium underline">
            voice profile
          </Link>{" "}
          first — it&apos;s what makes the drafts sound like you.
        </div>
      )}

      <AddLeadForm />
      <LeadsBoard leads={leads} profileReady={ready} />
    </div>
  );
}
