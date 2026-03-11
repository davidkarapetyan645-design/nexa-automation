"use client";

import { GlowCard } from "@/components/ui/glow-card";

type CaseStudyCardProps = {
  niche: string;
  metric: string;
  challenge: string;
  solution: string;
  result: string;
};

export function CaseStudyCard({
  niche,
  metric,
  challenge,
  solution,
  result,
}: CaseStudyCardProps) {
  return (
    <GlowCard className="flex h-full flex-col">
      <div className="flex items-start justify-between gap-4">
        <div>
          <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.3em] text-slate-300/65">
            Кейс
          </span>
          <h3 className="mt-4 text-2xl font-semibold text-white">{niche}</h3>
        </div>
        <div className="rounded-2xl border border-brand-cyan/25 bg-brand-cyan/8 px-4 py-3 text-right shadow-[0_0_24px_rgba(48,229,255,0.16)]">
          <div className="text-xs uppercase tracking-[0.26em] text-brand-cyan/78">
            Результат
          </div>
          <div className="mt-2 text-lg font-semibold text-white">{metric}</div>
        </div>
      </div>

      <div className="mt-8 space-y-5">
        <div>
          <div className="text-sm font-semibold text-slate-200">Задача</div>
          <p className="mt-2 text-sm leading-7 text-slate-300/72">{challenge}</p>
        </div>
        <div>
          <div className="text-sm font-semibold text-slate-200">AI-решение</div>
          <p className="mt-2 text-sm leading-7 text-slate-300/72">{solution}</p>
        </div>
        <div>
          <div className="text-sm font-semibold text-slate-200">Результат</div>
          <p className="mt-2 text-sm leading-7 text-slate-300/72">{result}</p>
        </div>
      </div>
    </GlowCard>
  );
}
