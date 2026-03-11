"use client";

import { motion } from "framer-motion";
import { Mail, MapPin, Sparkles } from "lucide-react";

import { ContactForm } from "@/components/sections/contact-form";
import { SectionHeader } from "@/components/ui/section-header";
import { SectionWrapper } from "@/components/ui/section-wrapper";
import { companyProfile, contactHighlights } from "@/data/site-content";
import { staggerContainer, viewport } from "@/lib/motion";

export function ContactSection() {
  return (
    <SectionWrapper id="contact" className="section-divider pb-24 lg:pb-32">
      <div className="grid gap-10 lg:grid-cols-[0.92fr_1.08fr] lg:items-start">
        <div>
          <SectionHeader
            eyebrow="Контактная форма"
            title="Покажем, как AI может взять на себя заявки, звонки и клиентское общение"
            description="Расскажите о вашем процессе, и мы предложим сценарий автоматизации, который ускорит ответ клиенту и разгрузит команду."
          />

          <motion.div
            className="mt-8 grid gap-4"
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            variants={staggerContainer}
          >
            {contactHighlights.map((highlight) => (
              <motion.div
                key={highlight}
                variants={{
                  hidden: { opacity: 0, x: -18 },
                  visible: {
                    opacity: 1,
                    x: 0,
                    transition: { duration: 0.68, ease: "easeOut" },
                  },
                }}
                className="surface-glass-soft rounded-[24px] px-5 py-4"
              >
                <div className="flex items-start gap-4">
                  <div className="mt-1 flex h-10 w-10 items-center justify-center rounded-full bg-brand-cyan/12 text-brand-cyan">
                    <Sparkles className="h-5 w-5" />
                  </div>
                  <p className="text-sm leading-7 text-slate-200/82">{highlight}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <div className="surface-glass-soft rounded-[24px] p-5">
              <div className="flex items-center gap-3 text-sm font-semibold text-white">
                <Mail className="h-4 w-4 text-brand-cyan" />
                Email
              </div>
              <a
                href={`mailto:${companyProfile.email}`}
                className="mt-3 block text-sm leading-7 text-slate-300/76 hover:text-white"
              >
                {companyProfile.email}
              </a>
            </div>
            <div className="surface-glass-soft rounded-[24px] p-5">
              <div className="flex items-center gap-3 text-sm font-semibold text-white">
                <MapPin className="h-4 w-4 text-brand-sky" />
                География
              </div>
              <div className="mt-3 text-sm leading-7 text-slate-300/76">
                {companyProfile.location}
              </div>
            </div>
          </div>
        </div>

        <ContactForm />
      </div>
    </SectionWrapper>
  );
}
