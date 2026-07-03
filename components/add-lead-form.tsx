"use client";

import { useState, useTransition } from "react";
import { Plus } from "lucide-react";
import { CHANNELS, type Channel } from "@/lib/types";
import { CHANNEL_META } from "@/components/meta";
import { addLeadAction, type NewLeadInput } from "@/app/actions";
import { Btn, Field, inputCls } from "@/components/ui";

const EMPTY: NewLeadInput = {
  name: "",
  company: "",
  role: "",
  channel: "email",
  sourceUrl: "",
  context: "",
};

export function AddLeadForm() {
  const [form, setForm] = useState<NewLeadInput>(EMPTY);
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);

  function set<K extends keyof NewLeadInput>(key: K, value: NewLeadInput[K]) {
    setForm((f) => ({ ...f, [key]: value }));
    setError(null);
  }

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    startTransition(async () => {
      const res = await addLeadAction(form);
      if (res.ok) setForm(EMPTY);
      else setError(res.error);
    });
  }

  return (
    <form onSubmit={onSubmit} className="card p-5 space-y-4">
      <div className="grid gap-4 sm:grid-cols-3">
        <Field label="Name">
          <input
            className={inputCls}
            value={form.name}
            onChange={(e) => set("name", e.target.value)}
            placeholder="Ada Okafor"
          />
        </Field>
        <Field label="Company">
          <input
            className={inputCls}
            value={form.company}
            onChange={(e) => set("company", e.target.value)}
            placeholder="Vectorly"
          />
        </Field>
        <Field label="Their role">
          <input
            className={inputCls}
            value={form.role}
            onChange={(e) => set("role", e.target.value)}
            placeholder="Founder / CTO"
          />
        </Field>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <Field label="Channel">
          <select
            className={inputCls}
            value={form.channel}
            onChange={(e) => set("channel", e.target.value as Channel)}
          >
            {CHANNELS.map((c) => (
              <option key={c} value={c}>
                {CHANNEL_META[c].label}
              </option>
            ))}
          </select>
        </Field>
        <div className="sm:col-span-2">
          <Field label="Where you found them" hint="LinkedIn / X / site link">
            <input
              className={inputCls}
              value={form.sourceUrl}
              onChange={(e) => set("sourceUrl", e.target.value)}
              placeholder="https://x.com/ada"
            />
          </Field>
        </div>
      </div>

      <Field
        label="Context"
        hint="What are they building? A recent post, a shared interest, why you're reaching out. This becomes the hook."
      >
        <textarea
          className={`${inputCls} min-h-24 resize-y`}
          value={form.context}
          onChange={(e) => set("context", e.target.value)}
          placeholder="Just raised a seed round for an AI eval platform. Posted last week about struggling to hire engineers who actually understand agent loops. I've built exactly that."
        />
      </Field>

      <div className="flex items-center gap-3">
        <Btn type="submit" loading={pending}>
          <Plus className="size-4" />
          Add lead
        </Btn>
        {error && <span className="text-sm text-red-400">{error}</span>}
      </div>
    </form>
  );
}
