"use client";

import { useState, useTransition } from "react";
import { Check, Save } from "lucide-react";
import type { VoiceProfile } from "@/lib/types";
import { saveProfileAction } from "@/app/actions";
import { Btn, Field, inputCls } from "@/components/ui";

export function ProfileForm({ profile }: { profile: VoiceProfile }) {
  const [form, setForm] = useState<VoiceProfile>(profile);
  const [pending, startTransition] = useTransition();
  const [status, setStatus] = useState<
    { ok: boolean; msg: string } | null
  >(null);

  function set<K extends keyof VoiceProfile>(key: K, value: VoiceProfile[K]) {
    setForm((f) => ({ ...f, [key]: value }));
    setStatus(null);
  }

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    startTransition(async () => {
      const res = await saveProfileAction(form);
      setStatus(
        res.ok
          ? { ok: true, msg: "Voice profile saved." }
          : { ok: false, msg: res.error },
      );
    });
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Your name" hint="Used as the sender.">
          <input
            className={inputCls}
            value={form.name}
            onChange={(e) => set("name", e.target.value)}
            placeholder="Jordan Rivera"
          />
        </Field>
        <Field label="Headline" hint="A one-line 'who you are'.">
          <input
            className={inputCls}
            value={form.headline}
            onChange={(e) => set("headline", e.target.value)}
            placeholder="Final-year CS · builds AI agents · shipped 8 side projects"
          />
        </Field>
      </div>

      <Field
        label="Background & proof"
        hint="What you've built and why it matters. This is your credibility — be concrete."
      >
        <textarea
          className={`${inputCls} min-h-28 resize-y`}
          value={form.background}
          onChange={(e) => set("background", e.target.value)}
          placeholder="Founder's office at Bricx building AI-agent tooling. Shipped SecretQuery (anonymous feedback SaaS), a chess-coaching platform, and a content engine that writes in a founder's voice. Comfortable across Next.js, LLMs, and product."
        />
      </Field>

      <Field
        label="What you're looking for"
        hint="The goal of every message. Roles, clients, intros?"
      >
        <textarea
          className={`${inputCls} min-h-20 resize-y`}
          value={form.lookingFor}
          onChange={(e) => set("lookingFor", e.target.value)}
          placeholder="Full-time roles at seed/Series-A AI startups where I can own agent infrastructure. Open to founding-engineer and founder's-office roles."
        />
      </Field>

      <Field
        label="Voice & tone"
        hint="Optional. How you sound + any do's/don'ts."
      >
        <textarea
          className={`${inputCls} min-h-20 resize-y`}
          value={form.tone}
          onChange={(e) => set("tone", e.target.value)}
          placeholder="Direct, warm, a little dry. No corporate speak, no hype. Short sentences. Never grovel."
        />
      </Field>

      <Field
        label="Writing sample"
        hint="Optional but powerful. Paste something you actually wrote — the model matches its cadence."
      >
        <textarea
          className={`${inputCls} min-h-28 resize-y`}
          value={form.writingSample}
          onChange={(e) => set("writingSample", e.target.value)}
          placeholder="Paste a message, post, or email you wrote and liked."
        />
      </Field>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Links" hint="Portfolio, GitHub, LinkedIn — one per line.">
          <textarea
            className={`${inputCls} min-h-20 resize-y`}
            value={form.links}
            onChange={(e) => set("links", e.target.value)}
            placeholder={"github.com/you\nyourportfolio.com"}
          />
        </Field>
        <Field label="Sign-off" hint="How you end emails.">
          <textarea
            className={`${inputCls} min-h-20 resize-y`}
            value={form.signature}
            onChange={(e) => set("signature", e.target.value)}
            placeholder={"Jordan\ngithub.com/you"}
          />
        </Field>
      </div>

      <div className="flex items-center gap-3">
        <Btn type="submit" loading={pending}>
          <Save className="size-4" />
          Save profile
        </Btn>
        {status && (
          <span
            className={`flex items-center gap-1.5 text-sm ${
              status.ok ? "text-emerald-400" : "text-red-400"
            }`}
          >
            {status.ok && <Check className="size-4" />}
            {status.msg}
          </span>
        )}
      </div>
    </form>
  );
}
