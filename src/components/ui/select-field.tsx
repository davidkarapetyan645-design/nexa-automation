import type { SelectHTMLAttributes } from "react";

import { cn } from "@/lib/utils";

type SelectFieldProps = SelectHTMLAttributes<HTMLSelectElement> & {
  label: string;
  error?: string;
  options: string[];
};

export function SelectField({
  label,
  error,
  options,
  className,
  id,
  ...props
}: SelectFieldProps) {
  const fieldId = id ?? props.name;

  return (
    <label className="block">
      <span className="mb-3 block text-sm font-medium text-slate-200">{label}</span>
      <select
        id={fieldId}
        className={cn(
          "w-full rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3.5 text-sm text-white outline-none focus:border-brand-cyan/50 focus:bg-white/[0.06] focus:shadow-[0_0_0_4px_rgba(48,229,255,0.08)]",
          className,
        )}
        {...props}
      >
        <option value="" className="bg-slate-950 text-slate-200">
          Выберите вариант
        </option>
        {options.map((option) => (
          <option
            key={option}
            value={option}
            className="bg-slate-950 text-slate-200"
          >
            {option}
          </option>
        ))}
      </select>
      {error ? (
        <span className="mt-2 block text-sm text-rose-300">{error}</span>
      ) : null}
    </label>
  );
}
