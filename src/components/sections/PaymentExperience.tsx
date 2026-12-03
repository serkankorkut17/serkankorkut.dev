import { useTranslations } from "next-intl";
import { card, sectionPad } from "@/lib/styles";
import SectionHeading from "./SectionHeading";

export default function PaymentExperience() {
  const t = useTranslations("PaymentExperience");

  return (
    <section className={`${sectionPad} border-b border-term-border bg-term-bg text-term-fg`}>
      <div className="mx-auto max-w-[1280px]">
        <SectionHeading eyebrow={t("tag")} title={t("title")} sub={t("focus")} />
        <ul className={`${card} m-0 grid list-none divide-y divide-term-border p-0 md:grid-cols-3 md:divide-x md:divide-y-0`}>
          <li className="p-6 text-[15px] leading-relaxed">{t("development")}</li>
          <li className="p-6 text-[15px] leading-relaxed">{t("messageFlows")}</li>
          <li className="p-6 text-[15px] leading-relaxed">{t("troubleshooting")}</li>
        </ul>
      </div>
    </section>
  );
}
