"use client";

import { motion } from "framer-motion";

import { cn } from "@/lib/utils";

type GradientOrbProps = {
  className?: string;
};

export function GradientOrb({ className }: GradientOrbProps) {
  return (
    <motion.div
      aria-hidden
      className={cn(
        "pointer-events-none absolute rounded-full blur-3xl will-change-transform",
        className,
      )}
      animate={{
        scale: [1, 1.08, 0.98, 1],
        opacity: [0.45, 0.62, 0.48, 0.45],
        y: [0, -18, 12, 0],
      }}
      transition={{
        duration: 16,
        repeat: Number.POSITIVE_INFINITY,
        ease: "easeInOut",
      }}
    />
  );
}
