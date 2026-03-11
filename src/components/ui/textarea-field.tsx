import type { TextareaHTMLAttributes } from "react";

import { cn } from "@/lib/utils";

type TextareaFieldProps = TextareaHTMLAttributes<HTMLTextAreaElement> & {
  label: string;
  error?: string;
};

export function TextareaField({
  label,
  error,
  className,
  id,
  ...props
}: TextareaFieldProps) {
  const fieldId = id ?? props.name;

  return (
    <label className="block">
      <span className="mb-3 block text-sm font-medium text-slate-200">{label}</span>
      <textarea
        id={fieldId}
        className={cn(
          "min-h-36 w-full rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3.5 text-sm text-white outline-none placeholder:text-slate-400/70 focus:border-brand-cyan/50 focus:bg-white/[0.06] focus:shadow-[0_0_0_4px_rgba(48,229,255,0.08)]",
          className,
        )}
        {...props}
      />
      {error ? (
        <span className="mt-2 block text-sm text-rose-300">{error}</span>
      ) : null}
    </label>
  );
}
