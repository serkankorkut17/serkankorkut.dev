"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { useTranslations, useLocale } from "next-intl";
import { getFeaturedProjects, type Locale } from "@/lib/projects";
import SectionHeading from "./SectionHeading";
import { btnSecondary, card, sectionPad } from "@/lib/styles";
import { cn } from "@/lib/utils";

export default function FeaturedWork() {
  const t = useTranslations("FeaturedWork");
  const locale = useLocale() as Locale;
  const featured = getFeaturedProjects(3);

  return (
    <section className={cn(sectionPad, "border-b border-term-border bg-term-bg-inset text-term-fg")}>
      <div className="mx-auto max-w-[1280px]">
        <SectionHeading
          eyebrow={t("tag")}
          title={t("title")}
          action={
            <Link href="/projects" className={cn(btnSecondary, "w-fit")}>
              {t("viewAll")}
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          }
        />

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3">
          {featured.map((p) => (
            <Link
              key={p.slug}
              href={`/projects/${p.slug}`}
              className={cn(
                card,
                "group flex flex-col overflow-hidden text-term-fg no-underline transition-colors hover:border-term-fg-muted motion-reduce:transition-none"
              )}
            >
              {p.images[0] && (
                <div className="relative aspect-video w-full overflow-hidden border-b border-term-border bg-term-bg-inset">
                  <Image
                    src={p.images[0]}
                    alt={p.title[locale]}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transition-none"
                  />
                </div>
              )}
              <div className="flex flex-1 flex-col gap-3 p-6">
                <div className="font-mono text-[11px] text-term-fg-faint">
                  {p.year} · {p.kind[locale]}
                </div>
                <div className="flex items-start justify-between gap-4">
                  <h3 className="m-0 text-[18px] font-semibold leading-[1.3] tracking-[-0.01em]">
                    {p.title[locale]}
                  </h3>
                  <ArrowUpRight
                    className="mt-0.5 size-4 shrink-0 text-term-fg-faint transition-colors group-hover:text-term-accent"
                    aria-hidden="true"
                  />
                </div>
                {!p.images[0] && (
                  <p className="m-0 line-clamp-5 text-[14px] leading-relaxed text-term-fg-muted">
                    {p.description[locale]}
                  </p>
                )}
                <div className="mt-auto pt-2 font-mono text-[12px] text-term-fg-muted">
                  {p.stack.join(" · ")}
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
