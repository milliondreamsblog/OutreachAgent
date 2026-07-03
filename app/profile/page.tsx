import { getProfile } from "@/lib/store";
import { ProfileForm } from "@/components/profile-form";

export const dynamic = "force-dynamic";

export default async function ProfilePage() {
  const profile = await getProfile();

  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-2xl font-semibold tracking-tight">Your voice</h1>
        <p className="mt-1 max-w-2xl text-sm text-muted">
          This is the persona every draft is written as. The more specific and
          real it is, the less every message sounds like AI.
        </p>
      </header>

      <div className="card p-6">
        <ProfileForm profile={profile} />
      </div>
    </div>
  );
}
