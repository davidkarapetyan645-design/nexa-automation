"use client";

import { motion } from "framer-motion";

import { ProcessStepCard } from "@/components/ui/process-step-card";
import { SectionHeader } from "@/components/ui/section-header";
import { SectionWrapper } from "@/components/ui/section-wrapper";
import { processSteps } from "@/data/site-content";
import { staggerContainer, viewport } from "@/lib/motion";

export function ProcessSection() {
  return (
    <SectionWrapper id="how-it-works" className="section-divider">
      <SectionHeader
        eyebrow="Как это работает"
        title="Сценарий автоматизации, который встраивается в реальный бизнес-процесс"
        description="Мы не показываем абстрактный AI. Мы проектируем конкретную цепочку действий: от первого сообщения или звонка до записи, квалификации лида и передачи данных в вашу систему."
        align="center"
      />

      <motion.div
        className="relative mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-4"
        initial="hidden"
        whileInView="visible"
        viewport={viewport}
        variants={staggerContainer}
      >
        <div className="pointer-events-none absolute left-6 right-6 top-10 hidden h-px bg-[linear-gradient(90deg,transparent,rgba(103,182,255,0.42),rgba(48,229,255,0.42),transparent)] xl:block" />
        {processSteps.map((step) => (
          <motion.div
            key={step.title}
            variants={{
              hidden: { opacity: 0, y: 22 },
              visible: {
                opacity: 1,
                y: 0,
                transition: { duration: 0.72, ease: "easeOut" },
              },
            }}
          >
            <ProcessStepCard {...step} />
          </motion.div>
        ))}
      </motion.div>
    </SectionWrapper>
  );
}
