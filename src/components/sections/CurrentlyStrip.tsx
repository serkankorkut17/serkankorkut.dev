"use client";

import { useTranslations, useLocale } from "next-intl";
import currentlyData from "@/data/CurrentlyData.json";
import SectionHeading from "./SectionHeading";
import { card, sectionPad } from "@/lib/styles";
import { cn } from "@/lib/utils";

type Locale = "en" | "tr";

export default function CurrentlyStrip() {
  const t = useTranslations("CurrentlyStrip");
  const locale = useLocale() as Locale;

  const updated = new Intl.DateTimeFormat(locale === "tr" ? "tr-TR" : "en-US", {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(currentlyData.updated));

  return (
    <section className={cn(sectionPad, "border-b border-term-border bg-term-bg text-term-fg")}>
      <div className="mx-auto max-w-[1280px]">
        <SectionHeading
          eyebrow={t("tag")}
          title={t("title")}
          action={
            <p className="m-0 font-mono text-[12px] text-term-fg-faint">
              {t("updated", { date: updated })}
            </p>
          }
        />

        <div className={cn(card, "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4")}>
          {currentlyData.items.map((it) => (
            <div
              key={it.id}
              className="flex flex-col gap-2 border-b border-term-border p-6 last:border-b-0 sm:[&:nth-child(n+3)]:border-b-0 sm:[&:nth-child(odd)]:border-r lg:border-b-0 lg:border-r lg:last:border-r-0 md:p-7"
            >
              <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-term-fg-faint">
                {it.label[locale]}
              </div>
              <div className="text-[17px] font-semibold leading-[1.3] text-term-fg">
                {it.val[locale]}
              </div>
              <div className="mt-auto text-[13px] leading-[1.5] text-term-fg-muted">
                {it.sub[locale]}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
