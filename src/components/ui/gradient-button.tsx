"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

import { cn } from "@/lib/utils";

type GradientButtonProps = {
  children: ReactNode;
  className?: string;
  href?: string;
  type?: "button" | "submit" | "reset";
  icon?: boolean;
  disabled?: boolean;
  onClick?: () => void;
};

const baseClassName =
  "group relative inline-flex min-h-12 items-center justify-center gap-2 overflow-hidden rounded-full px-6 py-3 text-sm font-semibold text-slate-950 shadow-[0_18px_50px_rgba(48,229,255,0.24)]";

function ButtonContent({
  children,
  icon,
}: {
  children: ReactNode;
  icon: boolean;
}) {
  return (
    <>
      <span className="absolute inset-0 bg-[linear-gradient(135deg,#67b6ff_0%,#30e5ff_45%,#9b6bff_100%)] transition-transform duration-500 group-hover:scale-105" />
      <span className="absolute inset-[1px] rounded-full bg-[linear-gradient(135deg,rgba(248,252,255,0.95),rgba(215,240,255,0.92))]" />
      <span className="relative z-10 inline-flex items-center gap-2">
        {children}
        {icon ? (
          <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
        ) : null}
      </span>
    </>
  );
}

export function GradientButton({
  children,
  className,
  href,
  type = "button",
  icon = true,
  disabled,
  onClick,
}: GradientButtonProps) {
  const motionProps = {
    whileHover: { y: -2, scale: 1.01 },
    whileTap: { scale: 0.98 },
  } as const;

  if (href) {
    return (
      <motion.div {...motionProps}>
        <Link href={href} onClick={onClick} className={cn(baseClassName, className)}>
          <ButtonContent icon={icon}>{children}</ButtonContent>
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
      <ButtonContent icon={icon}>{children}</ButtonContent>
    </motion.button>
  );
}
