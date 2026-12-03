"use client";

import { useState, type ComponentProps } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Menu, Moon, Search, Sun, X } from "lucide-react";
import { useTranslations, useLocale } from "next-intl";
import { Sheet, SheetContent, SheetTrigger, SheetTitle, SheetDescription, SheetClose } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";
import { useTheme } from "@/hooks/useTheme";

const iconBtn =
  "flex h-8 w-8 cursor-pointer items-center justify-center rounded-md border border-term-border bg-transparent text-term-fg-muted transition-colors hover:border-term-fg-muted hover:text-term-fg";

function Brand(props: Omit<ComponentProps<typeof Link>, "href">) {
  return (
    <Link {...props} href="/" className="flex items-center gap-2.5 text-term-fg no-underline">
      <span className="flex h-6 w-6 items-center justify-center rounded-[5px] bg-term-accent text-[13px] font-bold text-black">
        S
      </span>
      <span className="text-[14px] font-semibold tracking-[-0.01em]">
        serkankorkut<span className="font-normal text-term-fg-faint">.dev</span>
      </span>
    </Link>
  );
}

export default function Navigation() {
  const router = useRouter();
  const pathname = usePathname();
  const locale = useLocale();
  const t = useTranslations("Navigation");
  const { theme, toggle: onToggleTheme, mounted } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  const onToggleLang = () => {
    const newLang = locale === "en" ? "tr" : "en";
    document.cookie = `NEXT_LOCALE=${newLang}; path=/; max-age=31536000`;
    router.refresh();
  };

  const items = [
    { id: "home", label: t("home"), path: "/" },
    { id: "projects", label: t("projects"), path: "/projects" },
    { id: "contact", label: t("contact"), path: "/contact" },
  ];

  const isActive = (path: string) =>
    path === "/" ? pathname === "/" : pathname === path || pathname.startsWith(`${path}/`);

  // Theme is only known after mount (set by the inline script); avoid a wrong icon flash.
  const ThemeIcon = !mounted ? null : theme === "dark" ? Sun : Moon;

  const langToggle = (
    <button
      onClick={onToggleLang}
      className="flex h-8 cursor-pointer items-center gap-1.5 rounded-md border border-term-border bg-transparent px-2.5 font-mono text-[11px] text-term-fg-faint transition-colors hover:border-term-fg-muted"
      aria-label={locale === "en" ? "Türkçe'ye geç" : "Switch to English"}
    >
      <span className={cn(locale === "en" && "font-semibold text-term-fg")}>EN</span>
      <span>/</span>
      <span className={cn(locale === "tr" && "font-semibold text-term-fg")}>TR</span>
    </button>
  );

  const themeToggle = (
    <button onClick={onToggleTheme} aria-label={t("toggleTheme")} title={t("toggleTheme")} className={iconBtn}>
      {ThemeIcon && <ThemeIcon className="size-4" aria-hidden="true" />}
    </button>
  );

  return (
    <header className="sticky top-0 z-[100] border-b border-term-border bg-term-bg/85 text-[14px] backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-[1280px] items-center gap-6 px-6 md:px-8">
        <Brand />

        <nav className="ml-4 hidden gap-1 md:flex">
          {items.map((it) => {
            const active = isActive(it.path);
            return (
              <Link
                key={it.id}
                href={it.path}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "rounded-md px-3 py-1.5 no-underline transition-colors",
                  active ? "bg-term-bg-inset text-term-fg" : "text-term-fg-muted hover:text-term-fg"
                )}
              >
                {it.label}
              </Link>
            );
          })}
        </nav>

        <div className="ml-auto flex items-center gap-2">
          <button
            onClick={() => window.dispatchEvent(new Event("cmdk-open"))}
            title={t("commandPalette")}
            aria-label={t("commandPalette")}
            className="hidden h-8 cursor-pointer items-center gap-2 rounded-md border border-term-border bg-transparent pl-2.5 pr-1.5 text-[12px] text-term-fg-faint transition-colors hover:border-term-fg-muted hover:text-term-fg-muted sm:flex"
          >
            <Search className="size-3.5" aria-hidden="true" />
            <kbd className="rounded border border-term-border px-1.5 py-px font-mono text-[10px]">Ctrl K</kbd>
          </button>

          <div className="hidden items-center gap-2 sm:flex">
            {langToggle}
            {themeToggle}
          </div>

          <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
            <SheetTrigger className={cn(iconBtn, "md:hidden")} aria-label={t("openMenu")}>
              <Menu className="size-4" aria-hidden="true" />
            </SheetTrigger>
            <SheetContent
              side="left"
              className="flex w-[min(86vw,320px)] flex-col border-none bg-term-bg p-0 shadow-[8px_0_32px_rgba(0,0,0,0.4)] [&>button]:hidden"
            >
              <SheetTitle className="sr-only">{t("navigation")}</SheetTitle>
              <SheetDescription className="sr-only">{t("navigation")}</SheetDescription>

              <div className="flex h-14 shrink-0 items-center justify-between border-b border-term-border px-5">
                <Brand onClick={closeMenu} />
                <SheetClose className={iconBtn} aria-label={t("closeMenu")}>
                  <X className="size-4" aria-hidden="true" />
                </SheetClose>
              </div>

              <div className="shrink-0 px-5 pb-2 pt-6 font-mono text-[11px] uppercase tracking-[0.16em] text-term-fg-faint">
                {t("navigation")}
              </div>

              <nav className="flex shrink-0 flex-col gap-0.5 px-3">
                {items.map((it) => {
                  const active = isActive(it.path);
                  return (
                    <Link
                      key={it.id}
                      href={it.path}
                      onClick={closeMenu}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "rounded-md px-3 py-3 text-[16px] no-underline transition-colors",
                        active ? "bg-term-bg-inset font-medium text-term-fg" : "text-term-fg-muted hover:bg-term-bg-inset"
                      )}
                    >
                      {it.label}
                    </Link>
                  );
                })}
              </nav>

              <div className="flex-1" />

              <div className="flex shrink-0 items-center gap-2.5 border-t border-term-border px-5 py-4">
                <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-term-fg-faint">
                  {t("prefs")}
                </div>
                <div className="flex-1" />
                {langToggle}
                {themeToggle}
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
