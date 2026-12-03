/** Shared class strings for the site's link-styled buttons. */
const base =
  "inline-flex items-center justify-center gap-2 rounded-md px-5 py-3 text-sm font-medium no-underline transition-colors motion-reduce:transition-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-term-accent";

export const btnPrimary = `${base} bg-term-accent text-black hover:bg-term-accent/90`;

export const btnSecondary = `${base} border border-term-border bg-transparent text-term-fg hover:border-term-fg-muted hover:bg-term-bg-inset`;

export const card =
  "rounded-lg border border-term-border bg-term-bg-elevated";

export const chip =
  "rounded-[4px] border border-term-border px-2 py-0.5 font-mono text-[11px] text-term-fg-muted";

export const sectionPad = "w-full px-6 py-20 md:px-8 md:py-28";
