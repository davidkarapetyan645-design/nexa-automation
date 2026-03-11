"use client";

import { useEffect, useState } from "react";
import { Menu } from "lucide-react";

import { MobileMenu } from "@/components/sections/mobile-menu";
import { BrandLogo } from "@/components/ui/brand-logo";
import { GradientButton } from "@/components/ui/gradient-button";
import { navItems } from "@/data/site-content";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-40 transition-all duration-300",
          scrolled ? "pt-3" : "pt-5",
        )}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div
            className={cn(
              "flex items-center justify-between rounded-full border px-4 py-3 transition-all duration-300 sm:px-5",
              scrolled
                ? "border-white/10 bg-slate-950/72 shadow-[0_18px_60px_rgba(2,6,23,0.35)] backdrop-blur-xl"
                : "border-white/8 bg-slate-950/36 backdrop-blur-md",
            )}
          >
            <BrandLogo />

            <nav className="hidden items-center gap-7 lg:flex">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="text-sm text-slate-200/78 hover:text-white"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <div className="hidden lg:block">
              <GradientButton href="#contact" className="min-w-44">
                Получить AI-аудит
              </GradientButton>
            </div>

            <button
              type="button"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-slate-100 lg:hidden"
              onClick={() => setMenuOpen(true)}
              aria-label="Открыть меню"
              aria-expanded={menuOpen}
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
}
