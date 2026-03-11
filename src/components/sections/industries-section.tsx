"use client";

import { motion } from "framer-motion";

import { IndustryCard } from "@/components/ui/industry-card";
import { SectionHeader } from "@/components/ui/section-header";
import { SectionWrapper } from "@/components/ui/section-wrapper";
import { industries } from "@/data/site-content";
import { staggerContainer, viewport } from "@/lib/motion";

export function IndustriesSection() {
  return (
    <SectionWrapper id="industries" className="section-divider">
      <div className="grid gap-12 lg:grid-cols-[0.86fr_1.14fr] lg:items-start">
        <SectionHeader
          eyebrow="Для каких бизнесов"
          title="Подходит компаниям, где скорость ответа напрямую влияет на продажи"
          description="Чем больше повторяющихся вопросов, записей, квалификации лидов и входящих обращений, тем быстрее AI даёт измеримый эффект в операционке."
        />

        <motion.div
          className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3"
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
          variants={staggerContainer}
        >
          {industries.map((industry) => (
            <motion.div
              key={industry.title}
              variants={{
              hidden: { opacity: 0, y: 22 },
              visible: {
                opacity: 1,
                y: 0,
                transition: { duration: 0.72, ease: "easeOut" },
              },
            }}
          >
              <IndustryCard {...industry} />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </SectionWrapper>
  );
}
