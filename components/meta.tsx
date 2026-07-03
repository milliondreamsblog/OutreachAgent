import { Mail, MessageSquare, AtSign, Send, type LucideIcon } from "lucide-react";
import type { Channel, Status } from "@/lib/types";

export const STATUS_META: Record<
  Status,
  { label: string; chip: string; dot: string }
> = {
  new: {
    label: "New",
    chip: "bg-zinc-500/10 text-zinc-300 border-zinc-500/25",
    dot: "bg-zinc-400",
  },
  drafted: {
    label: "Drafted",
    chip: "bg-accent/10 text-accent border-accent/30",
    dot: "bg-accent",
  },
  approved: {
    label: "Approved",
    chip: "bg-sky-500/10 text-sky-300 border-sky-500/25",
    dot: "bg-sky-400",
  },
  sent: {
    label: "Sent",
    chip: "bg-violet-500/10 text-violet-300 border-violet-500/25",
    dot: "bg-violet-400",
  },
  replied: {
    label: "Replied",
    chip: "bg-emerald-500/10 text-emerald-300 border-emerald-500/25",
    dot: "bg-emerald-400",
  },
  archived: {
    label: "Archived",
    chip: "bg-zinc-500/10 text-subtle border-line",
    dot: "bg-subtle",
  },
};

export const CHANNEL_META: Record<
  Channel,
  { label: string; icon: LucideIcon }
> = {
  email: { label: "Email", icon: Mail },
  linkedin: { label: "LinkedIn", icon: MessageSquare },
  x: { label: "X", icon: AtSign },
  other: { label: "Other", icon: Send },
};

export function StatusBadge({ status }: { status: Status }) {
  const m = STATUS_META[status];
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium ${m.chip}`}
    >
      <span className={`size-1.5 rounded-full ${m.dot}`} />
      {m.label}
    </span>
  );
}
