"use client";

import { motion } from "framer-motion";

import { revealUp, viewport } from "@/lib/motion";
import { cn } from "@/lib/utils";

type SectionHeaderProps = {
  eyebrow: string;
  title: string;
  description: string;
  align?: "left" | "center";
  className?: string;
};

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = "left",
  className,
}: SectionHeaderProps) {
  return (
    <motion.div
      className={cn(
        "max-w-3xl",
        align === "center" ? "mx-auto text-center" : "text-left",
        className,
      )}
      initial="hidden"
      whileInView="visible"
      viewport={viewport}
      variants={revealUp}
    >
      <div
        className={cn(
          "mb-5 inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.34em] text-slate-300/78 backdrop-blur-md",
          align === "center" ? "justify-center" : "justify-start",
        )}
      >
        <span className="h-2 w-2 rounded-full bg-brand-cyan shadow-[0_0_18px_rgba(48,229,255,0.9)]" />
        {eyebrow}
      </div>
      <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-[3.35rem] lg:leading-[1.05]">
        {title}
      </h2>
      <p className="mt-5 max-w-2xl text-base leading-8 text-slate-300/74 sm:text-lg">
        {description}
      </p>
    </motion.div>
  );
}
