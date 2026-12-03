import Link from "next/link";
import { useTranslations } from "next-intl";
import { EMAIL, GITHUB_URL, LINKEDIN_URL } from "@/lib/site";

export default function Footer() {
  const t = useTranslations("Footer");

  const cols = [
    {
      head: t("pages"),
      items: [
        { l: t("home"), href: "/" },
        { l: t("projects"), href: "/projects" },
        { l: t("contact"), href: "/contact" },
      ],
    },
    {
      head: t("elsewhere"),
      items: [
        { l: t("github"), href: GITHUB_URL, external: true },
        { l: t("linkedin"), href: LINKEDIN_URL, external: true },
        { l: t("email"), href: process.env.NEXT_PUBLIC_EMAIL_URL || `mailto:${EMAIL}` },
      ],
    },
  ];

  return (
    <footer className="w-full border-t border-term-border bg-term-bg text-term-fg-muted">
      <div className="mx-auto max-w-[1280px] px-6 pb-6 pt-16 md:px-8">
        <div className="grid grid-cols-1 gap-12 pb-12 sm:grid-cols-[1.6fr_1fr_1fr]">
          <div>
            <div className="mb-4 flex items-center gap-2.5">
              <span className="flex h-6 w-6 items-center justify-center rounded-[5px] bg-term-accent text-[13px] font-bold text-black">
                S
              </span>
              <span className="text-[15px] font-semibold text-term-fg">
                serkankorkut<span className="font-normal text-term-fg-faint">.dev</span>
              </span>
            </div>
            <p className="m-0 max-w-[320px] text-[14px] leading-[1.65]">{t("desc")}</p>
          </div>

          {cols.map((c) => (
            <div key={c.head}>
              <div className="mb-4 font-mono text-[11px] uppercase tracking-[0.16em] text-term-fg-faint">
                {c.head}
              </div>
              <ul className="m-0 flex list-none flex-col gap-2.5 p-0">
                {c.items.map((it) => (
                  <li key={it.l}>
                    <Link
                      href={it.href}
                      {...("external" in it ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      className="text-[14px] text-term-fg-muted no-underline transition-colors hover:text-term-fg"
                    >
                      {it.l}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="group relative flex w-full overflow-hidden py-8 md:py-10" aria-hidden="true">
        <div
          className="animate-footer-marquee flex select-none whitespace-nowrap font-display text-[clamp(56px,12vw,160px)] font-bold leading-[0.9] tracking-[-0.05em] text-transparent"
          style={{ WebkitTextStroke: "1px var(--term-border)" }}
        >
          {[...Array(6)].map((_, i) => (
            <span key={i} className="px-6 md:px-10">
              serkankorkut
              <span className="text-term-accent" style={{ WebkitTextStroke: "0" }}>
                .
              </span>
              dev
            </span>
          ))}
        </div>
      </div>

      <div className="mx-auto max-w-[1280px] px-6 pb-8 md:px-8">
        <div className="flex flex-col items-start justify-between gap-3 border-t border-term-border pt-6 text-[13px] text-term-fg-faint sm:flex-row sm:items-center">
          <span>
            © {new Date().getFullYear()} Serkan Korkut. {t("copy")}
          </span>
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-term-fg-muted no-underline transition-colors hover:text-term-fg"
          >
            {t("source")}
          </a>
        </div>
      </div>
    </footer>
  );
}
