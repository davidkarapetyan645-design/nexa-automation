import type { ComponentPropsWithoutRef, ReactNode } from "react";

import { cn } from "@/lib/utils";

type SectionWrapperProps = ComponentPropsWithoutRef<"section"> & {
  children: ReactNode;
  innerClassName?: string;
};

export function SectionWrapper({
  children,
  className,
  innerClassName,
  ...props
}: SectionWrapperProps) {
  return (
    <section className={cn("relative py-20 sm:py-24 lg:py-28", className)} {...props}>
      <div
        className={cn(
          "mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8",
          innerClassName,
        )}
      >
        {children}
      </div>
    </section>
  );
}
