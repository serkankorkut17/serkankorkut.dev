"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useTranslations, useLocale } from "next-intl";
import { cn } from "@/lib/utils";
import { getAllProjects, type Locale } from "@/lib/projects";
import SectionHeading from "./SectionHeading";
import { card, chip, sectionPad } from "@/lib/styles";

const COLS = "md:grid-cols-[48px_72px_1.3fr_1.5fr_24px]";

export default function Projects() {
  const t = useTranslations("Projects");
  const locale = useLocale() as Locale;
  const projects = getAllProjects();

  return (
    <section className={cn(sectionPad, "border-b border-term-border bg-term-bg text-term-fg")}>
      <div className="mx-auto max-w-[1280px]">
        <SectionHeading as="h1" eyebrow={t("tag")} title={t("title")} sub={t("sub")} />

        <div className={cn(card, "overflow-hidden")}>
          <div
            className={cn(
              "hidden gap-4 border-b border-term-border bg-term-bg-inset px-6 py-3 font-mono text-[11px] uppercase tracking-[0.12em] text-term-fg-faint md:grid",
              COLS
            )}
          >
            <div>{t("col1")}</div>
            <div>{t("col2")}</div>
            <div>{t("col3")}</div>
            <div>{t("col4")}</div>
            <div />
          </div>

          {projects.map((p, i) => (
            <Link
              key={p.slug}
              href={`/projects/${p.slug}`}
              className={cn(
                "group grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-2 px-6 py-5 text-term-fg no-underline transition-colors hover:bg-term-bg-inset motion-reduce:transition-none md:grid",
                COLS,
                i < projects.length - 1 && "border-b border-term-border"
              )}
            >
              <div className="hidden font-mono text-[13px] text-term-fg-faint md:block">{p.n}</div>
              <div className="hidden font-mono text-[13px] text-term-fg-muted md:block">{p.year}</div>
              <div>
                <div className="text-[16px] font-medium text-term-fg">{p.title[locale]}</div>
                <div className="mt-1 text-[13px] text-term-fg-muted">
                  <span className="md:hidden">{p.year} · </span>
                  {p.kind[locale]}
                </div>
              </div>
              <div className="hidden flex-wrap gap-1.5 md:flex">
                {p.stack.map((s) => (
                  <span key={s} className={chip}>
                    {s}
                  </span>
                ))}
              </div>
              <ArrowUpRight
                className="size-4 justify-self-end text-term-fg-faint transition-colors group-hover:text-term-accent motion-reduce:transition-none"
                aria-hidden="true"
              />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
