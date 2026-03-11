"use client";

import type { LucideIcon } from "lucide-react";

import { GlowCard } from "@/components/ui/glow-card";
import { IconBadge } from "@/components/ui/icon-badge";

type ProcessStepCardProps = {
  icon: LucideIcon;
  label?: string;
  title: string;
  description: string;
};

export function ProcessStepCard({
  icon,
  label,
  title,
  description,
}: ProcessStepCardProps) {
  return (
    <GlowCard className="h-full">
      <div className="flex items-start justify-between gap-4">
        <IconBadge icon={icon} />
        {label ? (
          <span className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.26em] text-slate-300/65">
            {label}
          </span>
        ) : null}
      </div>
      <h3 className="mt-6 text-xl font-semibold text-white">{title}</h3>
      <p className="mt-4 text-sm leading-7 text-slate-300/74">{description}</p>
    </GlowCard>
  );
}
