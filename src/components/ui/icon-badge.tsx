import type { LucideIcon } from "lucide-react";

import { cn } from "@/lib/utils";

type IconBadgeProps = {
  icon: LucideIcon;
  className?: string;
};

export function IconBadge({ icon: Icon, className }: IconBadgeProps) {
  return (
    <div
      className={cn(
        "relative inline-flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-gradient-to-br from-brand-blue/24 via-brand-sky/10 to-brand-violet/24 shadow-[0_10px_30px_rgba(37,99,255,0.18)]",
        className,
      )}
    >
      <div className="absolute inset-px rounded-[15px] bg-slate-950/72 backdrop-blur-md" />
      <Icon className="relative z-10 h-6 w-6 text-slate-100" />
    </div>
  );
}
