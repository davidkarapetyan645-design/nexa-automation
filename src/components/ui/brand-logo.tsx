import Image from "next/image";
import Link from "next/link";

import { cn } from "@/lib/utils";

type BrandLogoProps = {
  className?: string;
  href?: string;
  showTagline?: boolean;
};

export function BrandLogo({
  className,
  href = "/",
  showTagline = true,
}: BrandLogoProps) {
  const content = (
    <div className={cn("flex items-center gap-3", className)}>
      <div className="relative flex h-11 w-11 items-center justify-center rounded-2xl border border-white/12 bg-white/6 shadow-[0_12px_30px_rgba(37,99,255,0.16)] backdrop-blur-md">
        <Image
          src="/brand/nexa-mark.svg"
          alt="Логотип NEXA Automation"
          width={30}
          height={30}
          className="h-7 w-7"
          priority
        />
      </div>
      <div className="leading-none">
        <span className="block font-display text-lg font-semibold tracking-[0.28em] text-white">
          NEXA
        </span>
        {showTagline ? (
          <span className="mt-1 block text-[11px] uppercase tracking-[0.32em] text-slate-300/65">
            Automation
          </span>
        ) : null}
      </div>
    </div>
  );

  if (!href) {
    return content;
  }

  return (
    <Link href={href} className="inline-flex items-center">
      {content}
    </Link>
  );
}
