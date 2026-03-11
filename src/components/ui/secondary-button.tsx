"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { motion } from "framer-motion";

import { cn } from "@/lib/utils";

type SecondaryButtonProps = {
  children: ReactNode;
  className?: string;
  href?: string;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  onClick?: () => void;
};

const baseClassName =
  "inline-flex min-h-12 items-center justify-center rounded-full border border-white/12 bg-white/[0.04] px-6 py-3 text-sm font-semibold text-slate-100 backdrop-blur-md";

export function SecondaryButton({
  children,
  className,
  href,
  type = "button",
  disabled,
  onClick,
}: SecondaryButtonProps) {
  const motionProps = {
    whileHover: { y: -2, scale: 1.01 },
    whileTap: { scale: 0.98 },
  } as const;

  if (href) {
    return (
      <motion.div {...motionProps}>
        <Link href={href} onClick={onClick} className={cn(baseClassName, className)}>
          {children}
        </Link>
      </motion.div>
    );
  }

  return (
    <motion.button
      {...motionProps}
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={cn(
        baseClassName,
        disabled && "cursor-not-allowed opacity-65",
        className,
      )}
    >
      {children}
    </motion.button>
  );
}
