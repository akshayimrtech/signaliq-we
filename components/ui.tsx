import Link from "next/link";
import type { ReactNode } from "react";

export function cx(...parts: (string | false | null | undefined)[]) {
  return parts.filter(Boolean).join(" ");
}

export type Tone = "neutral" | "signal" | "verified" | "alert" | "ink";

/* ---------------------------------------------------------------- headers */

export function PageHeader({
  title,
  lead,
  actions,
  crumb,
  kicker,
}: {
  title: ReactNode;
  lead?: ReactNode;
  actions?: ReactNode;
  crumb?: { label: string; href: string };
  kicker?: ReactNode;
}) {
  return (
    <header className="mb-8 flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
      <div className="max-w-3xl">
        {crumb && (
          <Link href={crumb.href} className="mb-2 inline-block text-[13px] text-muted underline decoration-rule-strong underline-offset-4 hover:decoration-ink">
            {crumb.label}
          </Link>
        )}
        {kicker && <div className="mb-1 text-[13px] font-semibold">{kicker}</div>}
        <h1 className="font-serif text-[32px] leading-[1.12] font-medium tracking-[-0.012em] text-balance">{title}</h1>
        {lead && <p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-muted">{lead}</p>}
      </div>
      {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
    </header>
  );
}

/* A ruled section: a heavy rule, a small title, then content. No box. */
export function Section({
  title,
  aside,
  children,
  className,
  id,
}: {
  title: ReactNode;
  aside?: ReactNode;
  children: ReactNode;
  className?: string;
  id?: string;
}) {
  return (
    <section id={id} className={cx("min-w-0", className)}>
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-0.5 border-t-2 border-ink pt-2 pb-2.5">
        <h2 className="text-[13px] font-semibold">{title}</h2>
        {aside && <div className="text-[12.5px] text-muted">{aside}</div>}
      </div>
      {children}
    </section>
  );
}

/* ---------------------------------------------------------------- controls */

type ButtonProps = {
  children: ReactNode;
  variant?: "primary" | "secondary" | "link";
  href?: string;
  type?: "button" | "submit";
  onClick?: () => void;
  disabled?: boolean;
};

const buttonClass = {
  primary: "h-8 rounded-[3px] bg-ink px-3 text-white hover:bg-ink-2",
  secondary: "h-8 rounded-[3px] border border-rule-strong bg-paper px-3 text-ink hover:border-ink",
  link: "text-ink underline decoration-rule-strong underline-offset-4 hover:decoration-ink",
};

export function Button({ children, variant = "secondary", href, type = "button", onClick, disabled }: ButtonProps) {
  const cls = cx(
    "inline-flex items-center justify-center gap-1.5 text-[13px] font-medium whitespace-nowrap transition-colors",
    buttonClass[variant],
    disabled && "pointer-events-none opacity-45",
  );
  if (href) {
    return (
      <Link href={href} className={cls}>
        {children}
      </Link>
    );
  }
  return (
    <button type={type} className={cls} onClick={onClick} disabled={disabled}>
      {children}
    </button>
  );
}

export const field = "h-8 rounded-[3px] border border-rule-strong bg-paper px-2 text-[13px] hover:border-ink";

/* ------------------------------------------------------------------ labels */

const dot: Record<Tone, string> = {
  neutral: "bg-rule-strong",
  signal: "bg-signal",
  verified: "bg-verified",
  alert: "bg-alert",
  ink: "bg-ink",
};

/* A state: a small square and a word. Never a filled pill. */
export function Status({ tone = "neutral", children }: { tone?: Tone; children: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-1.5 text-[13px] whitespace-nowrap">
      <span className={cx("h-[7px] w-[7px] shrink-0", dot[tone])} aria-hidden />
      {children}
    </span>
  );
}

const tagTone: Record<Tone, string> = {
  neutral: "border-rule-strong text-muted",
  signal: "border-signal bg-signal-wash text-signal-ink",
  verified: "border-verified/50 bg-verified-wash text-verified-ink",
  alert: "border-alert/40 bg-alert-wash text-alert",
  ink: "border-ink bg-ink text-white",
};

/* A category: thin outline, small text. */
export function Tag({ tone = "neutral", children }: { tone?: Tone; children: ReactNode }) {
  return (
    <span className={cx("inline-block rounded-[2px] border px-1.5 text-[11.5px] leading-[18px] whitespace-nowrap", tagTone[tone])}>
      {children}
    </span>
  );
}

/* A numbered source mark. Every fact carries at least one. */
export function Cite({ n, href }: { n: number | number[]; href?: string }) {
  const list = Array.isArray(n) ? n : [n];
  return (
    <>
      {list.map((i) => (
        <a
          key={i}
          href={href ?? `#src-${i}`}
          title={`Source ${i}`}
          className="num relative -top-[3px] ml-[3px] inline-block min-w-[15px] border border-verified/50 px-[3px] text-center text-[10px] leading-[13px] font-medium text-verified-ink no-underline hover:bg-verified-wash"
        >
          {i}
        </a>
      ))}
    </>
  );
}

export type Ref = { n: number; title: string; where: string; date?: string };

export function Sources({ refs }: { refs: Ref[] }) {
  return (
    <ol>
      {refs.map((r) => (
        <li key={r.n} id={`src-${r.n}`} className="flex gap-2.5 border-b border-rule py-2 last:border-0">
          <span className="num mt-[3px] inline-block h-[15px] min-w-[15px] border border-verified/50 px-[3px] text-center text-[10px] leading-[13px] font-medium text-verified-ink">
            {r.n}
          </span>
          <span>
            <span className="block text-[13px] leading-snug">{r.title}</span>
            <span className="block text-[12px] text-faint">
              {r.where}
              {r.date ? `, ${r.date}` : ""}
            </span>
          </span>
        </li>
      ))}
    </ol>
  );
}

/* ----------------------------------------------------------------- figures */

/* Three bars: how sure the system is that the event is real. */
export function Confidence({ level }: { level: "High" | "Medium" | "Low" }) {
  const filled = level === "High" ? 3 : level === "Medium" ? 2 : 1;
  return (
    <span className="inline-flex items-center gap-1.5 text-[13px] whitespace-nowrap">
      <span className="flex items-end gap-[2px]" aria-hidden>
        {[1, 2, 3].map((i) => (
          <span key={i} className={cx("w-[3px]", i <= filled ? "bg-ink" : "bg-rule-strong")} style={{ height: 3 + i * 3 }} />
        ))}
      </span>
      {level}
    </span>
  );
}

export function Fit({ value }: { value: number | null }) {
  if (value === null) return <span className="text-[13px] whitespace-nowrap text-faint">Not assessed</span>;
  return (
    <span className="inline-flex items-center gap-2">
      <span className="num w-5 text-right text-[13px] font-semibold">{value}</span>
      <span className="h-[5px] w-12 bg-rule" aria-hidden>
        <span className="block h-full bg-ink" style={{ width: `${value}%` }} />
      </span>
    </span>
  );
}

export function Meter({ value, max, tone = "ink" }: { value: number; max: number; tone?: "ink" | "signal" | "verified" | "alert" }) {
  const bar = { ink: "bg-ink", signal: "bg-signal", verified: "bg-verified", alert: "bg-alert" }[tone];
  return (
    <span className="block h-[5px] w-full bg-rule" aria-hidden>
      <span className={cx("block h-full", bar)} style={{ width: `${Math.min(100, (value / max) * 100)}%` }} />
    </span>
  );
}

/* Target against actual, on one line. */
export function Progress({ label, value, max, note, tone, prefix = "" }: { label: ReactNode; value: number; max: number; note?: ReactNode; tone?: "ink" | "signal" | "verified" | "alert"; prefix?: string }) {
  return (
    <div className="py-2.5">
      <div className="mb-1.5 flex items-baseline justify-between gap-3">
        <span className="text-[13px]">{label}</span>
        <span className="num text-[13px] font-semibold whitespace-nowrap">
          {prefix}
          {value.toLocaleString("en-IN")} of {prefix}
          {max.toLocaleString("en-IN")}
        </span>
      </div>
      <Meter value={value} max={max} tone={tone} />
      {note && <p className="mt-1.5 text-[12px] text-faint">{note}</p>}
    </div>
  );
}

/* ------------------------------------------------------------------ tables */

export const th = "border-b border-rule-strong px-3 py-2 text-left text-[12px] font-medium text-muted whitespace-nowrap first:pl-0 last:pr-0";
export const td = "border-b border-rule px-3 py-2.5 align-top text-[13px] first:pl-0 last:pr-0";

export function Table({ children, min = 640 }: { children: ReactNode; min?: number }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse" style={{ minWidth: min }}>
        {children}
      </table>
    </div>
  );
}

/* Label and value rows, for records. */
export function KV({ rows, stack }: { rows: { label: string; value: ReactNode }[]; stack?: boolean }) {
  return (
    <dl>
      {rows.map((r) => (
        <div key={r.label} className={cx("grid gap-x-4 gap-y-0.5 border-b border-rule py-2.5 last:border-0", !stack && "sm:grid-cols-[150px_1fr]")}>
          <dt className="text-[13px] text-muted">{r.label}</dt>
          <dd className="text-[13px]">{r.value}</dd>
        </div>
      ))}
    </dl>
  );
}

export function Note({ children, tone = "neutral" }: { children: ReactNode; tone?: "neutral" | "signal" | "verified" | "alert" }) {
  const cls = {
    neutral: "border-rule-strong text-muted",
    signal: "border-signal text-ink",
    verified: "border-verified text-ink",
    alert: "border-alert text-ink",
  }[tone];
  return <p className={cx("border-l-2 py-0.5 pl-3 text-[13px] leading-relaxed", cls)}>{children}</p>;
}
