"use client";

import { useState, type ComponentType } from "react";
import { ArrowUpRight, AtSign, Code2, Mail, MapPin, Plus } from "lucide-react";
import { useTranslations } from "next-intl";
import ContactForm from "./ContactForm";
import SectionHeading from "./SectionHeading";
import { card, sectionPad } from "@/lib/styles";
import { EMAIL, GITHUB_URL, LINKEDIN_URL } from "@/lib/site";
import { cn } from "@/lib/utils";

interface Channel {
  k: string;
  label: string;
  val: string;
  href?: string;
  Icon: ComponentType<{ className?: string }>;
}

interface Faq {
  q: string;
  a: string;
}

export default function Contact() {
  const t = useTranslations("Contact");
  const [openFaq, setOpenFaq] = useState(0);

  const channels: Channel[] = [
    {
      k: "email",
      label: t("email"),
      val: EMAIL,
      href: process.env.NEXT_PUBLIC_EMAIL_URL || `mailto:${EMAIL}`,
      Icon: Mail,
    },
    {
      k: "github",
      label: t("github"),
      val: process.env.NEXT_PUBLIC_GITHUB_HANDLE || "@serkankorkut17",
      href: GITHUB_URL,
      Icon: Code2,
    },
    {
      k: "linkedin",
      label: t("linkedin"),
      val: process.env.NEXT_PUBLIC_LINKEDIN_HANDLE || "in/serkankorkut",
      href: LINKEDIN_URL,
      Icon: AtSign,
    },
    {
      k: "location",
      label: t("location"),
      val: process.env.NEXT_PUBLIC_LOCATION_HANDLE || "İstanbul, Türkiye",
      Icon: MapPin,
    },
  ];

  const faq = Object.values(t.raw("faq") as Record<string, Faq>);

  return (
    <section className={cn(sectionPad, "border-b border-term-border bg-term-bg text-term-fg")}>
      <div className="mx-auto max-w-[1280px]">
        <SectionHeading as="h1" eyebrow={t("tag")} title={t("title")} sub={t("sub")} />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.4fr_1fr]">
          <ContactForm />

          <div className="flex flex-col">
            <h2 className="m-0 mb-4 font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-term-fg-muted">
              {t("channels")}
            </h2>
            <ul className={cn(card, "m-0 list-none p-0")}>
              {channels.map(({ k, label, val, href, Icon }) => {
                const body = (
                  <>
                    <Icon className="size-4 shrink-0 text-term-fg-faint" aria-hidden="true" />
                    <div className="min-w-0 flex-1">
                      <div className="text-[12px] text-term-fg-faint">{label}</div>
                      <div className="truncate text-[15px] font-medium text-term-fg">{val}</div>
                    </div>
                    {href && (
                      <ArrowUpRight
                        className="size-4 shrink-0 text-term-fg-faint transition-colors group-hover:text-term-accent"
                        aria-hidden="true"
                      />
                    )}
                  </>
                );
                const rowCls = "flex items-center gap-4 px-5 py-4";
                return (
                  <li key={k} className="border-b border-term-border last:border-b-0">
                    {href ? (
                      <a
                        href={href}
                        {...(href.startsWith("mailto:") ? {} : { target: "_blank", rel: "noopener noreferrer" })}
                        className={cn(rowCls, "group no-underline transition-colors hover:bg-term-bg-inset")}
                      >
                        {body}
                      </a>
                    ) : (
                      <div className={rowCls}>{body}</div>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        <div className="mt-20">
          <h2 className="m-0 mb-6 font-display text-[28px] font-semibold tracking-[-0.03em] text-term-fg">
            {t("faqTitle")}
          </h2>
          <div className="border-t border-term-border">
            {faq.map((f, i) => {
              const open = openFaq === i;
              return (
                <div key={f.q} className="border-b border-term-border">
                  <button
                    onClick={() => setOpenFaq(open ? -1 : i)}
                    aria-expanded={open}
                    className="flex w-full cursor-pointer items-center gap-4 border-none bg-transparent py-5 text-left text-term-fg"
                  >
                    <span className="flex-1 text-[16px] font-medium">{f.q}</span>
                    <Plus
                      className={cn(
                        "size-4 shrink-0 text-term-fg-muted transition-transform motion-reduce:transition-none",
                        open && "rotate-45"
                      )}
                      aria-hidden="true"
                    />
                  </button>
                  {open && (
                    <p className="m-0 max-w-[720px] pb-6 text-[15px] leading-[1.7] text-term-fg-muted">
                      {f.a}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
