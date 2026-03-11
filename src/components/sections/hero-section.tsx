"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";

import { BrandLogo } from "@/components/ui/brand-logo";
import { GradientButton } from "@/components/ui/gradient-button";
import { SecondaryButton } from "@/components/ui/secondary-button";
import { SectionWrapper } from "@/components/ui/section-wrapper";
import { TrustPill } from "@/components/ui/trust-pill";
import { companyProfile, heroPills, heroStats } from "@/data/site-content";
import { staggerContainer, viewport } from "@/lib/motion";

const HeroVisual3D = dynamic(
  () => import("@/components/sections/hero-visual-3d"),
  {
    ssr: false,
    loading: () => (
      <div className="hero-mesh h-[420px] w-full animate-pulse rounded-[32px] border border-white/10 bg-[linear-gradient(180deg,rgba(15,24,48,0.9),rgba(8,12,25,0.72))]" />
    ),
  },
);

export function HeroSection() {
  return (
    <SectionWrapper
      id="hero"
      className="overflow-hidden pt-32 sm:pt-36 lg:pt-40"
      innerClassName="relative"
    >
      <div className="absolute inset-y-0 left-[-10rem] w-[22rem] bg-[radial-gradient(circle_at_center,rgba(37,99,255,0.18),transparent_66%)] blur-3xl" />
      <div className="absolute right-[-8rem] top-12 h-[28rem] w-[28rem] bg-[radial-gradient(circle_at_center,rgba(155,107,255,0.16),transparent_64%)] blur-3xl" />

      <div className="grid items-center gap-14 lg:grid-cols-[1.02fr_0.98fr] lg:gap-12">
        <motion.div
          className="relative z-10"
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
          viewport={viewport}
        >
          <motion.div
            variants={{
              hidden: { opacity: 0, y: 24 },
              visible: {
                opacity: 1,
                y: 0,
                transition: { duration: 0.72, ease: "easeOut" },
              },
            }}
            className="inline-flex rounded-full border border-white/10 bg-white/[0.04] p-2 pr-5 backdrop-blur-xl"
          >
            <BrandLogo href="" />
          </motion.div>

          <motion.h1
            variants={{
              hidden: { opacity: 0, y: 28 },
              visible: {
                opacity: 1,
                y: 0,
                transition: { duration: 0.82, ease: "easeOut" },
              },
            }}
            className="mt-8 max-w-3xl text-4xl font-semibold leading-[1.02] tracking-tight text-white sm:text-5xl lg:text-[4.45rem]"
          >
            AI-сотрудники, которые{" "}
            <span className="text-gradient">
              принимают заявки, отвечают клиентам и усиливают продажи 24/7
            </span>
          </motion.h1>

          <motion.p
            variants={{
              hidden: { opacity: 0, y: 24 },
              visible: {
                opacity: 1,
                y: 0,
                transition: { duration: 0.78, ease: "easeOut" },
              },
            }}
            className="mt-7 max-w-2xl text-lg leading-8 text-slate-300/74"
          >
            {companyProfile.name} проектирует и внедряет чат-ботов, голосовых
            AI-ассистентов и сценарии автоматизации, которые берут на себя
            рутинное общение, обработку лидов, запись и поддержку без участия
            менеджеров в каждом касании.
          </motion.p>

          <motion.div
            variants={{
              hidden: { opacity: 0, y: 18 },
              visible: {
                opacity: 1,
                y: 0,
                transition: { duration: 0.7, ease: "easeOut" },
              },
            }}
            className="mt-9 flex flex-col gap-4 sm:flex-row"
          >
            <GradientButton href="#contact" className="sm:min-w-52">
              Получить AI-аудит
            </GradientButton>
            <SecondaryButton href="#case-studies" className="sm:min-w-48">
              Смотреть кейсы
            </SecondaryButton>
          </motion.div>

          <motion.div
            variants={{
              hidden: { opacity: 0, y: 18 },
              visible: {
                opacity: 1,
                y: 0,
                transition: { duration: 0.76, ease: "easeOut" },
              },
            }}
            className="mt-10 flex flex-wrap gap-3"
          >
            {heroPills.map((pill) => (
              <TrustPill key={pill.label} label={pill.label} icon={pill.icon} />
            ))}
          </motion.div>

          <motion.div
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: {
                opacity: 1,
                y: 0,
                transition: { duration: 0.8, ease: "easeOut" },
              },
            }}
            className="mt-12 grid gap-4 sm:grid-cols-3"
          >
            {heroStats.map((stat) => (
              <div
                key={stat.label}
                className="surface-glass-soft rounded-[24px] p-5 shadow-glow"
              >
                <div className="text-2xl font-semibold text-white">{stat.value}</div>
                <p className="mt-2 text-sm leading-6 text-slate-300/72">
                  {stat.label}
                </p>
              </div>
            ))}
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, ease: "easeOut", delay: 0.15 }}
          className="relative"
        >
          <div className="absolute -left-3 top-12 z-10 rounded-2xl border border-white/10 bg-slate-950/76 px-4 py-3 backdrop-blur-xl">
            <div className="text-[11px] uppercase tracking-[0.28em] text-brand-cyan/78">
              Голос + чат
            </div>
            <div className="mt-2 text-sm text-slate-200">
              Сайт, WhatsApp, Telegram, телефония
            </div>
          </div>

          <div className="absolute -right-2 bottom-10 z-10 rounded-2xl border border-white/10 bg-slate-950/76 px-4 py-3 backdrop-blur-xl">
            <div className="text-[11px] uppercase tracking-[0.28em] text-brand-sky/78">
              CRM sync
            </div>
            <div className="mt-2 text-sm text-slate-200">
              Заявки, слоты, маршрутизация, статусы
            </div>
          </div>

          <HeroVisual3D />
        </motion.div>
      </div>
    </SectionWrapper>
  );
}
