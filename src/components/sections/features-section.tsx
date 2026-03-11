"use client";

import { motion } from "framer-motion";

import { FeatureCard } from "@/components/ui/feature-card";
import { SectionHeader } from "@/components/ui/section-header";
import { SectionWrapper } from "@/components/ui/section-wrapper";
import { features } from "@/data/site-content";
import { staggerContainer, viewport } from "@/lib/motion";

export function FeaturesSection() {
  return (
    <SectionWrapper id="capabilities" className="section-divider">
      <SectionHeader
        eyebrow="Возможности"
        title="AI-сервисы, которые автоматизируют общение и усиливают входящий поток"
        description="NEXA Automation внедряет решения, которые помогают компаниям отвечать быстрее, собирать больше лидов и разгружать команду от повторяющихся коммуникаций."
      />

      <motion.div
        className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-4"
        initial="hidden"
        whileInView="visible"
        viewport={viewport}
        variants={staggerContainer}
      >
        {features.map((feature) => (
          <motion.div
            key={feature.title}
            variants={{
              hidden: { opacity: 0, y: 22 },
              visible: {
                opacity: 1,
                y: 0,
                transition: { duration: 0.72, ease: "easeOut" },
              },
            }}
          >
            <FeatureCard {...feature} />
          </motion.div>
        ))}
      </motion.div>
    </SectionWrapper>
  );
}
