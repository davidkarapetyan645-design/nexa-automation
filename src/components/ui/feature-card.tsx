"use client";

import type { LucideIcon } from "lucide-react";

import { GlowCard } from "@/components/ui/glow-card";
import { IconBadge } from "@/components/ui/icon-badge";

type FeatureCardProps = {
  title: string;
  description: string;
  icon: LucideIcon;
  label?: string;
};

export function FeatureCard({
  title,
  description,
  icon,
  label,
}: FeatureCardProps) {
  return (
    <GlowCard className="h-full">
      <div className="flex items-start gap-4">
        <IconBadge icon={icon} />
        <div className="flex-1">
          {label ? (
            <span className="text-[11px] font-semibold uppercase tracking-[0.3em] text-brand-cyan/80">
              {label}
            </span>
          ) : null}
          <h3 className="mt-2 text-xl font-semibold text-white">{title}</h3>
          <p className="mt-4 text-sm leading-7 text-slate-300/74">{description}</p>
        </div>
      </div>
    </GlowCard>
  );
}
