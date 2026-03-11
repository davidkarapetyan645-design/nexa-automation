"use client";

import { motion } from "framer-motion";

import { FeatureCard } from "@/components/ui/feature-card";
import { SectionHeader } from "@/components/ui/section-header";
import { SectionWrapper } from "@/components/ui/section-wrapper";
import { advantages } from "@/data/site-content";
import { staggerContainer, viewport } from "@/lib/motion";

export function WhyNexaSection() {
  return (
    <SectionWrapper className="section-divider">
      <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
        <div>
          <SectionHeader
            eyebrow="Почему NEXA Automation"
            title="Делаем AI не витриной, а рабочим инструментом роста"
            description="Мы смотрим на автоматизацию как на часть коммерческого и сервисного контура бизнеса: где ускорить ответ, как не терять лидов и как встроить AI в уже работающую команду."
          />

          <div className="gradient-stroke surface-glass mt-8 rounded-[28px] p-6">
            <div className="text-[11px] font-semibold uppercase tracking-[0.34em] text-brand-cyan/82">
              Технологический стек
            </div>
            <p className="mt-4 text-base leading-8 text-slate-300/74">
              LLM-модели, сценарная логика, телефония, CRM-интеграции, мессенджеры
              и маршрутизация данных в единой архитектуре под ваш процесс.
            </p>
            <div className="mt-6 grid gap-3 text-sm text-slate-200/82 sm:grid-cols-2">
              <div className="rounded-2xl border border-white/8 bg-white/[0.03] px-4 py-3">
                Быстрый запуск пилота без тяжёлой инфраструктуры
              </div>
              <div className="rounded-2xl border border-white/8 bg-white/[0.03] px-4 py-3">
                Гибкая логика под продажи, сервис и запись
              </div>
            </div>
          </div>
        </div>

        <motion.div
          className="grid gap-6 md:grid-cols-2"
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
          variants={staggerContainer}
        >
          {advantages.map((advantage) => (
            <motion.div
              key={advantage.title}
              variants={{
              hidden: { opacity: 0, y: 22 },
              visible: {
                opacity: 1,
                y: 0,
                transition: { duration: 0.72, ease: "easeOut" },
              },
            }}
          >
              <FeatureCard {...advantage} />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </SectionWrapper>
  );
}
