"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useTranslations, useLocale } from "next-intl";
import type { Project, Locale } from "@/lib/projects";
import { cn } from "@/lib/utils";

interface ProjectNavProps {
  prev: Project | null;
  next: Project | null;
}

const linkCls =
  "group flex flex-col gap-1.5 rounded-lg border border-term-border p-5 text-term-fg no-underline transition-colors hover:border-term-fg-muted motion-reduce:transition-none";

export default function ProjectNav({ prev, next }: ProjectNavProps) {
  const t = useTranslations("ProjectDetail");
  const locale = useLocale() as Locale;

  return (
    <nav className="mt-16 grid grid-cols-1 gap-4 border-t border-term-border pt-8 sm:grid-cols-2">
      <div>
        {prev && (
          <Link href={`/projects/${prev.slug}`} className={linkCls}>
            <span className="flex items-center gap-1.5 text-[12px] text-term-fg-faint">
              <ArrowLeft className="size-3.5" aria-hidden="true" />
              {t("previous")}
            </span>
            <span className="text-[15px] font-medium text-term-fg-muted transition-colors group-hover:text-term-fg">
              {prev.title[locale]}
            </span>
          </Link>
        )}
      </div>
      <div>
        {next && (
          <Link href={`/projects/${next.slug}`} className={cn(linkCls, "items-end text-right")}>
            <span className="flex items-center gap-1.5 text-[12px] text-term-fg-faint">
              {t("next")}
              <ArrowRight className="size-3.5" aria-hidden="true" />
            </span>
            <span className="text-[15px] font-medium text-term-fg-muted transition-colors group-hover:text-term-fg">
              {next.title[locale]}
            </span>
          </Link>
        )}
      </div>
    </nav>
  );
}
