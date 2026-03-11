"use client";

import { motion } from "framer-motion";

import { GradientButton } from "@/components/ui/gradient-button";
import { SecondaryButton } from "@/components/ui/secondary-button";
import { SectionWrapper } from "@/components/ui/section-wrapper";

export function CTASection() {
  return (
    <SectionWrapper className="section-divider">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.28 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="gradient-stroke relative overflow-hidden rounded-[36px] px-6 py-10 surface-glass sm:px-10 sm:py-12 lg:px-14 lg:py-14"
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(37,99,255,0.2),transparent_28%),radial-gradient(circle_at_bottom_right,rgba(155,107,255,0.22),transparent_30%)]" />
        <div className="relative z-10 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <div className="mb-4 inline-flex rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.32em] text-slate-300/78">
              Следующий шаг
            </div>
            <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-[3.1rem]">
              Подключите AI-автоматизацию, которая возьмёт на себя заявки,
              звонки и общение с клиентами
            </h2>
            <p className="mt-5 max-w-2xl text-base leading-8 text-slate-300/74 sm:text-lg">
              Покажем, где именно AI может снять нагрузку с команды, ускорить
              ответ и увеличить конверсию в вашем бизнесе.
            </p>
          </div>

          <div className="flex flex-col gap-4 sm:flex-row">
            <GradientButton href="#contact" className="sm:min-w-52">
              Оставить заявку
            </GradientButton>
            <SecondaryButton href="#capabilities" className="sm:min-w-48">
              Изучить возможности
            </SecondaryButton>
          </div>
        </div>
      </motion.div>
    </SectionWrapper>
  );
}
