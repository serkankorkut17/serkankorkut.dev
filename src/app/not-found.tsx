import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Eyebrow } from "@/components/sections/SectionHeading";
import { btnPrimary, btnSecondary } from "@/lib/styles";

export default async function NotFound() {
  const t = await getTranslations("NotFoundPage");

  return (
    <main className="flex min-h-[calc(100vh-56px)] items-center justify-center border-b border-term-border bg-term-bg px-6 text-term-fg md:px-8">
      <div className="w-full max-w-[560px]">
        <Eyebrow className="mb-6">{t("tag")}</Eyebrow>
        <h1 className="m-0 font-display text-[40px] font-semibold leading-[1.05] tracking-[-0.035em] text-term-fg md:text-[56px]">
          {t("description")}
        </h1>
        <p className="mt-5 max-w-[480px] text-[15px] leading-[1.7] text-term-fg-muted">
          {t("longDescription")}
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/" className={btnPrimary}>
            {t("backToHome")}
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
          <Link href="/contact" className={btnSecondary}>
            {t("contact")}
          </Link>
        </div>
      </div>
    </main>
  );
}
