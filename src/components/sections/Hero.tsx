import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { useTranslations } from "next-intl";
import ppImage from "@/images/pp.jpeg";
import { CV_URL, LINKEDIN_URL } from "@/lib/site";
import { Eyebrow } from "./SectionHeading";
import { btnPrimary, btnSecondary } from "@/lib/styles";

type Value = string | string[];

const DAILY_STACK = ["Java", "Spring Boot", "MSSQL", "Oracle"];
const PROFILE_LINK = "inline-flex items-center gap-1 rounded-sm text-sm text-term-fg underline decoration-term-border underline-offset-4 hover:text-term-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-term-accent";

const PROFILE: [key: string, value: Value][] = [
  ["name", "Serkan Korkut"],
  ["role", "Backend Engineer"],
  ["company", "MapaGlobal"],
  ["focus", ["FAST", "Siper", "Kolay Adresleme"]],
  ["stack", DAILY_STACK],
  ["education", "Marmara University, CE '25"],
];

function Str({ children }: { children: string }) {
  return <span className="text-term-syntax-str">&quot;{children}&quot;</span>;
}

function CodeValue({ value }: { value: Value }) {
  if (typeof value === "string") return <Str>{value}</Str>;
  return (
    <>
      [
      {value.map((v, i) => (
        <span key={v}>
          {i > 0 && ", "}
          <Str>{v}</Str>
        </span>
      ))}
      ]
    </>
  );
}

export default function Hero() {
  const t = useTranslations("Hero");

  return (
    <section className="w-full border-b border-term-border bg-term-bg text-term-fg">
      <div className="mx-auto grid min-h-[calc(100vh-56px)] max-w-[1280px] grid-cols-1 px-6 md:px-8 lg:grid-cols-[1.3fr_1fr]">
        {/* Left — intro */}
        <div className="flex flex-col justify-center border-b border-term-border py-20 lg:border-b-0 lg:border-r lg:pr-14">
          <Eyebrow className="mb-8">{t("tag")}</Eyebrow>

          <h1 className="m-0 font-display text-[48px] font-semibold leading-[1] tracking-[-0.045em] text-term-fg sm:text-[64px] lg:text-[80px]">
            {t("title")}
            <br />
            <span className="text-term-accent">{t("accent")}</span>
          </h1>

          <p className="mt-8 max-w-[540px] text-[17px] leading-[1.65] text-term-fg-muted">
            {t("sub")}
          </p>

          <div className="mt-10 flex flex-wrap gap-3">
            <Link href="/projects" className={btnPrimary}>
              {t("cta1")}
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
            <Link href="/contact" className={btnSecondary}>
              {t("cta2")}
            </Link>
          </div>

          <section id="cv" aria-labelledby="cv-heading" className="mt-8 flex flex-wrap items-baseline gap-x-4 gap-y-2">
            <h2 id="cv-heading" className="m-0 text-sm font-medium text-term-fg-muted">
              {t("cvTitle")}
            </h2>
            {CV_URL && (
              <a href={CV_URL} target="_blank" rel="noopener noreferrer" className={PROFILE_LINK}>
                {t("viewCv")}
                <ArrowUpRight className="size-3.5" aria-hidden="true" />
              </a>
            )}
            <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className={PROFILE_LINK}>
              LinkedIn
              <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </a>
          </section>

          <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-term-border pt-6 font-mono text-[12px] text-term-fg-muted">
            <span className="text-term-fg-faint">{t("stackLabel")}</span>
            {DAILY_STACK.map((s) => (
              <span key={s}>{s}</span>
            ))}
          </div>
        </div>

        {/* Right — profile card */}
        <div className="flex flex-col justify-center overflow-hidden py-20 lg:pl-14">
          <div className="overflow-hidden rounded-lg border border-term-border bg-term-bg-elevated shadow-[0_16px_40px_rgba(0,0,0,0.06)] dark:shadow-[0_24px_48px_rgba(0,0,0,0.4)]">
            <div className="flex h-9 items-center gap-2 border-b border-term-border bg-term-bg-inset px-4">
              <div className="flex gap-[6px]" aria-hidden="true">
                <div className="h-[10px] w-[10px] rounded-full bg-term-border" />
                <div className="h-[10px] w-[10px] rounded-full bg-term-border" />
                <div className="h-[10px] w-[10px] rounded-full bg-term-border" />
              </div>
              <div className="ml-auto font-mono text-[11px] text-term-fg-faint">profile.ts</div>
            </div>

            <div className="flex items-center gap-4 p-6 pb-2">
              <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full ring-1 ring-term-border">
                <Image src={ppImage} alt="Serkan Korkut" fill sizes="56px" className="object-cover" priority />
              </div>
              <div>
                <div className="text-base font-semibold text-term-fg">Serkan Korkut</div>
                <div className="mt-0.5 text-[13px] text-term-fg-muted">İstanbul, Türkiye</div>
              </div>
            </div>

            <pre className="m-0 overflow-x-auto p-6 font-mono text-[13px] leading-[1.8] text-term-fg">
              <div>
                <span className="text-term-syntax-kw">export const</span>{" "}
                <span className="text-term-syntax-prop">profile</span> = {"{"}
              </div>
              {PROFILE.map(([key, value]) => (
                <div key={key}>
                  {"  "}
                  <span className="text-term-syntax-prop">{key}</span>: <CodeValue value={value} />,
                </div>
              ))}
              <div>{"};"}</div>
            </pre>
          </div>
        </div>
      </div>
    </section>
  );
}
