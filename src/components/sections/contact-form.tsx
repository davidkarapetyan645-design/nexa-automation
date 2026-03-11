"use client";

import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

import { GradientButton } from "@/components/ui/gradient-button";
import { InputField } from "@/components/ui/input-field";
import { SelectField } from "@/components/ui/select-field";
import { TextareaField } from "@/components/ui/textarea-field";
import { businessTypeOptions } from "@/data/site-content";
import {
  contactSchema,
  type ContactFormValues,
} from "@/lib/contact-schema";

type SubmitState =
  | { type: "idle"; message?: undefined }
  | { type: "success"; message: string }
  | { type: "error"; message: string };

export function ContactForm() {
  const [submitState, setSubmitState] = useState<SubmitState>({ type: "idle" });

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      companyName: "",
      businessType: "",
      message: "",
    },
  });

  const onSubmit = handleSubmit(async (values) => {
    setSubmitState({ type: "idle" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(values),
      });

      const payload = (await response.json()) as { message?: string };

      if (!response.ok) {
        throw new Error(
          payload.message ?? "Не удалось отправить заявку. Попробуйте ещё раз.",
        );
      }

      reset();
      setSubmitState({
        type: "success",
        message:
          "Заявка отправлена. Мы изучим задачу и свяжемся с вами в ближайшее время.",
      });
    } catch (error) {
      setSubmitState({
        type: "error",
        message:
          error instanceof Error
            ? error.message
            : "Ошибка отправки. Проверьте соединение и попробуйте ещё раз.",
      });
    }
  });

  return (
    <form
      onSubmit={onSubmit}
      className="gradient-stroke surface-glass rounded-[32px] p-6 shadow-glow sm:p-8"
      noValidate
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <InputField
          label="Имя"
          placeholder="Как к вам обращаться"
          autoComplete="name"
          error={errors.name?.message}
          {...register("name")}
        />
        <InputField
          label="Email"
          type="email"
          placeholder="you@company.com"
          autoComplete="email"
          error={errors.email?.message}
          {...register("email")}
        />
        <InputField
          label="Название компании"
          placeholder="Название компании"
          autoComplete="organization"
          error={errors.companyName?.message}
          {...register("companyName")}
        />
        <SelectField
          label="Тип бизнеса"
          options={businessTypeOptions}
          error={errors.businessType?.message}
          {...register("businessType")}
        />
      </div>

      <div className="mt-5">
        <TextareaField
          label="Сообщение"
          placeholder="Опишите, какие обращения, звонки или процессы вы хотите автоматизировать."
          error={errors.message?.message}
          {...register("message")}
        />
      </div>

      <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-xl text-sm leading-6 text-slate-300/70">
          Нажимая на кнопку, вы отправляете заявку на разбор задачи. Мы не
          показываем шаблонный SaaS-интерфейс, а предлагаем решение под ваш
          бизнес-процесс.
        </p>
        <GradientButton type="submit" className="sm:min-w-48" disabled={isSubmitting}>
          {isSubmitting ? "Отправка..." : "Отправить заявку"}
        </GradientButton>
      </div>

      {submitState.type !== "idle" ? (
        <div
          aria-live="polite"
          className={`mt-5 rounded-2xl px-4 py-3 text-sm ${
            submitState.type === "success"
              ? "border border-emerald-400/22 bg-emerald-400/10 text-emerald-100"
              : "border border-rose-400/22 bg-rose-400/10 text-rose-100"
          }`}
        >
          {submitState.message}
        </div>
      ) : null}
    </form>
  );
}
