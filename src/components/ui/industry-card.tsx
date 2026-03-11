"use client";

import type { LucideIcon } from "lucide-react";

import { GlowCard } from "@/components/ui/glow-card";
import { IconBadge } from "@/components/ui/icon-badge";

type IndustryCardProps = {
  title: string;
  description: string;
  icon: LucideIcon;
  note?: string;
};

export function IndustryCard({
  title,
  description,
  icon,
  note,
}: IndustryCardProps) {
  return (
    <GlowCard className="h-full">
      <IconBadge icon={icon} />
      <h3 className="mt-6 text-xl font-semibold text-white">{title}</h3>
      <p className="mt-4 text-sm leading-7 text-slate-300/74">{description}</p>
      {note ? (
        <div className="mt-6 rounded-2xl border border-white/8 bg-white/[0.03] px-4 py-3 text-sm text-slate-200/78">
          {note}
        </div>
      ) : null}
    </GlowCard>
  );
}
