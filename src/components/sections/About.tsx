"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useTranslations, useLocale } from "next-intl";
import aboutData from "@/data/AboutData.json";
import SectionHeading from "./SectionHeading";
import { btnPrimary, card, sectionPad } from "@/lib/styles";
import { cn } from "@/lib/utils";

type Locale = "en" | "tr";

export default function About() {
  const t = useTranslations("About");
  const locale = useLocale() as Locale;

  return (
    <section className={cn(sectionPad, "border-b border-term-border bg-term-bg text-term-fg")}>
      <div className="mx-auto max-w-[1280px]">
        <SectionHeading eyebrow={t("tag")} title={t("title")} sub={t("sub")} />

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {aboutData.cats.map((cat) => (
            <div key={cat.id} className={cn(card, "p-6 md:p-7")}>
              <h3 className="m-0 mb-6 font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-term-fg-muted">
                {cat.label[locale]}
              </h3>
              <ul className="m-0 flex list-none flex-col gap-5 p-0">
                {cat.items.map((item) => (
                  <li key={item.name}>
                    <div className="text-[15px] font-medium text-term-fg">{item.name}</div>
                    <div className="mt-1 text-[13px] leading-[1.55] text-term-fg-muted">
                      {item.note[locale]}
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className={cn(card, "mt-6 flex flex-col items-start justify-between gap-4 p-6 sm:flex-row sm:items-center md:px-7")}>
          <p className="m-0 text-[15px] text-term-fg">{t("collab")}</p>
          <Link href="/contact" className={btnPrimary}>
            {t("contact")}
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
