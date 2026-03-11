"use client";

import type { LucideIcon } from "lucide-react";
import { motion } from "framer-motion";

import { cn } from "@/lib/utils";

type TrustPillProps = {
  label: string;
  icon: LucideIcon;
  className?: string;
};

export function TrustPill({ label, icon: Icon, className }: TrustPillProps) {
  return (
    <motion.div
      whileHover={{ y: -4, scale: 1.01 }}
      className={cn(
        "inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/[0.05] px-4 py-3 text-sm text-slate-200/86 shadow-[0_12px_40px_rgba(4,8,20,0.28)] backdrop-blur-xl",
        className,
      )}
    >
      <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-sky/14 text-brand-cyan">
        <Icon className="h-4 w-4" />
      </span>
      <span>{label}</span>
    </motion.div>
  );
}
