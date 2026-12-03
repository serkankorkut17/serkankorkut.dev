"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import { useTranslations } from "next-intl";
import { Send } from "lucide-react";
import { btnPrimary } from "@/lib/styles";

type Status = "idle" | "sending" | "success" | "error";

const EMPTY = { name: "", email: "", message: "", company: "" };

export default function ContactForm() {
  const t = useTranslations("Contact");
  const [status, setStatus] = useState<Status>("idle");
  const [form, setForm] = useState(EMPTY);

  const update =
    (key: keyof typeof form) =>
    (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setForm((f) => ({ ...f, [key]: e.target.value }));

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (status === "sending") return;
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error("request failed");
      setStatus("success");
      setForm(EMPTY);
    } catch {
      setStatus("error");
    }
  };

  const sending = status === "sending";

  const field =
    "w-full rounded-md border border-term-border bg-term-bg px-3.5 py-3 text-[15px] text-term-fg outline-none transition-colors placeholder:text-term-fg-faint focus:border-term-accent disabled:opacity-60";
  const label = "text-[13px] font-medium text-term-fg";

  return (
    <form
      onSubmit={onSubmit}
      className="flex h-full flex-col gap-5 rounded-lg border border-term-border bg-term-bg-elevated p-6 md:p-8"
    >
      <h2 className="m-0 text-[20px] font-semibold tracking-[-0.01em] text-term-fg">
        {t("formTitle")}
      </h2>

      {/* Honeypot — hidden from users; bots that fill it are dropped server-side */}
      <input
        type="text"
        name="company"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        value={form.company}
        onChange={update("company")}
        style={{ position: "absolute", left: "-9999px", width: 1, height: 1, opacity: 0 }}
      />

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <label className="flex flex-col gap-2">
          <span className={label}>{t("nameLabel")}</span>
          <input
            required
            name="name"
            autoComplete="name"
            value={form.name}
            onChange={update("name")}
            disabled={sending}
            className={field}
            placeholder={t("namePlaceholder")}
          />
        </label>

        <label className="flex flex-col gap-2">
          <span className={label}>{t("emailLabel")}</span>
          <input
            required
            type="email"
            name="email"
            autoComplete="email"
            value={form.email}
            onChange={update("email")}
            disabled={sending}
            className={field}
            placeholder={t("emailPlaceholder")}
          />
        </label>
      </div>

      <label className="flex flex-1 flex-col gap-2">
        <span className={label}>{t("messageLabel")}</span>
        <textarea
          required
          minLength={10}
          name="message"
          value={form.message}
          onChange={update("message")}
          disabled={sending}
          className={`${field} min-h-[160px] flex-1 resize-y`}
          placeholder={t("messagePlaceholder")}
        />
      </label>

      <div className="flex flex-col-reverse items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p role="status" className="m-0 text-[14px]">
          {status === "success" && <span className="text-term-fg">{t("success")}</span>}
          {status === "error" && <span className="text-[#e5484d]">{t("error")}</span>}
        </p>
        <button
          type="submit"
          disabled={sending}
          className={`${btnPrimary} shrink-0 cursor-pointer border-none disabled:cursor-not-allowed disabled:opacity-60`}
        >
          {sending ? t("sending") : t("sendBtn")}
          <Send className="size-4" aria-hidden="true" />
        </button>
      </div>
    </form>
  );
}
