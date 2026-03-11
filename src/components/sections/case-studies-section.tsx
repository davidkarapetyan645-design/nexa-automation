"use client";

import { motion } from "framer-motion";

import { CaseStudyCard } from "@/components/ui/case-study-card";
import { SectionHeader } from "@/components/ui/section-header";
import { SectionWrapper } from "@/components/ui/section-wrapper";
import { caseStudies } from "@/data/site-content";
import { staggerContainer, viewport } from "@/lib/motion";

export function CaseStudiesSection() {
  return (
    <SectionWrapper id="case-studies" className="section-divider">
      <SectionHeader
        eyebrow="Кейсы клиентов"
        title="Примеры, где AI уже усиливает запись, конверсию и обработку входящего потока"
        description="Каждый сценарий построен вокруг конкретной задачи бизнеса: звонки, переписка, запись, поддержка и передача данных в CRM."
        align="center"
      />

      <motion.div
        className="mt-14 grid gap-6 xl:grid-cols-3"
        initial="hidden"
        whileInView="visible"
        viewport={viewport}
        variants={staggerContainer}
      >
        {caseStudies.map((caseStudy) => (
          <motion.div
            key={caseStudy.niche}
            variants={{
              hidden: { opacity: 0, y: 22 },
              visible: {
                opacity: 1,
                y: 0,
                transition: { duration: 0.74, ease: "easeOut" },
              },
            }}
          >
            <CaseStudyCard {...caseStudy} />
          </motion.div>
        ))}
      </motion.div>
    </SectionWrapper>
  );
}
