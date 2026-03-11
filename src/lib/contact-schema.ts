import { z } from "zod";

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Укажите имя, чтобы мы знали, как к вам обращаться."),
  email: z.email("Введите корректный email."),
  companyName: z
    .string()
    .trim()
    .min(2, "Укажите название компании или проекта."),
  businessType: z
    .string()
    .trim()
    .min(2, "Выберите тип бизнеса."),
  message: z
    .string()
    .trim()
    .min(20, "Опишите задачу чуть подробнее: минимум 20 символов.")
    .max(1500, "Сообщение слишком длинное. Сократите до 1500 символов."),
});

export type ContactFormValues = z.infer<typeof contactSchema>;
