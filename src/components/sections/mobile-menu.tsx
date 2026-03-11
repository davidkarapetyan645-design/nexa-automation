"use client";

import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";

import { BrandLogo } from "@/components/ui/brand-logo";
import { GradientButton } from "@/components/ui/gradient-button";
import { SecondaryButton } from "@/components/ui/secondary-button";
import { navItems } from "@/data/site-content";

type MobileMenuProps = {
  open: boolean;
  onClose: () => void;
};

export function MobileMenu({ open, onClose }: MobileMenuProps) {
  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-slate-950/72 backdrop-blur-lg lg:hidden"
        >
          <motion.div
            initial={{ x: 24, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: 24, opacity: 0 }}
            transition={{ duration: 0.28, ease: "easeOut" }}
            className="absolute right-4 top-4 w-[min(92vw,24rem)] rounded-[28px] border border-white/10 bg-slate-950/92 p-5 shadow-[0_30px_90px_rgba(2,6,23,0.55)]"
          >
            <div className="flex items-center justify-between gap-4">
              <BrandLogo />
              <button
                type="button"
                onClick={onClose}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-slate-100"
                aria-label="Закрыть меню"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <nav className="mt-8 space-y-2">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={onClose}
                  className="block rounded-2xl border border-transparent px-4 py-3 text-base text-slate-200/88 hover:border-white/10 hover:bg-white/[0.04]"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <div className="mt-8 grid gap-3">
              <GradientButton href="#contact" className="w-full" onClick={onClose}>
                Обсудить проект
              </GradientButton>
              <SecondaryButton href="#case-studies" className="w-full" onClick={onClose}>
                Смотреть кейсы
              </SecondaryButton>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
