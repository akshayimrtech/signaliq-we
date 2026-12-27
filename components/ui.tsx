import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { ChevronLeft, type LucideIcon } from "lucide-react";

export function cx(...parts: (string | false | null | undefined)[]) {
  return parts.filter(Boolean).join(" ");
}

export type Tone = "neutral" | "signal" | "verified" | "alert" | "ink" | "brand" | "sky";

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
    <header className="mb-7 flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
      <div className="max-w-3xl">
        {crumb && (
          <Link
            href={crumb.href}
            className="mb-3 inline-flex items-center gap-1 rounded-full bg-wash py-1 pr-3 pl-1.5 text-[12.5px] font-medium text-muted transition-colors hover:bg-brand-wash hover:text-brand-ink"
          >
            <ChevronLeft size={14} aria-hidden />
            {crumb.label}
          </Link>
        )}
        {kicker && <div className="mb-1.5 text-[13px] font-medium text-muted">{kicker}</div>}
        <h1 className="font-display text-[28px] leading-[1.12] font-semibold tracking-[-0.014em] text-balance">{title}</h1>
        {lead && <p className="mt-2 max-w-2xl text-[14.5px] leading-relaxed text-muted">{lead}</p>}
      </div>
      {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
    </header>
  );
}

/* A soft tile: the unit a screen is built from. Tone, not a border, sets it apart. */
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
    <section id={id} className={cx("min-w-0 rounded-[20px] bg-wash p-5 md:p-6", className)}>
      <div className="mb-3 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-0.5">
        <h2 className="text-[14.5px] font-semibold tracking-[-0.005em]">{title}</h2>
        {aside && <div className="text-[12.5px] text-muted">{aside}</div>}
      </div>
      {children}
    </section>
  );
}

/* The same tile without a title, for a table or a list that needs no heading. */
export function Panel({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cx("min-w-0 rounded-[20px] bg-wash p-5 md:p-6", className)}>{children}</div>;
}

/* A white card that sits on a tile: one thing a person can act on. */
export const card = "rounded-2xl bg-paper p-4 shadow-card";
export const cardHover = "transition duration-150 hover:-translate-y-0.5 hover:shadow-lift";

/* ---------------------------------------------------------------- controls */

type ButtonProps = {
  children: ReactNode;
  variant?: "primary" | "secondary" | "soft" | "link";
  href?: string;
  type?: "button" | "submit";
  onClick?: () => void;
  disabled?: boolean;
};

const buttonClass = {
  primary: "btn-primary h-9 rounded-[10px] px-3.5 font-semibold",
  secondary: "btn-secondary h-9 rounded-[10px] px-3.5 font-medium",
  soft: "h-8 rounded-[9px] bg-brand-wash px-3 text-[12.5px] font-semibold text-brand-ink hover:bg-brand hover:text-white",
  link: "font-semibold text-brand-ink underline-offset-4 hover:underline",
};

export function Button({ children, variant = "secondary", href, type = "button", onClick, disabled }: ButtonProps) {
  const cls = cx(
    "inline-flex items-center justify-center gap-1.5 text-[13px] whitespace-nowrap transition-[background-color,border-color,color,filter,transform] duration-150",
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

export const field =
  "h-9 rounded-[10px] border border-rule-strong bg-paper px-2.5 text-[13px] shadow-[0_1px_2px_rgb(13_19_33/0.04)] transition-colors hover:border-faint focus:border-brand";

/* A text link inside running copy or a table. */
export const link = "font-medium text-brand-ink underline-offset-4 hover:underline";

/* ------------------------------------------------------------------ labels */

const dot: Record<Tone, string> = {
  neutral: "bg-faint",
  signal: "bg-signal",
  verified: "bg-verified",
  alert: "bg-alert",
  ink: "bg-ink",
  brand: "bg-brand",
  sky: "bg-sky",
};

const pill: Record<Tone, string> = {
  neutral: "bg-paper text-muted ring-1 ring-rule ring-inset",
  signal: "bg-signal-wash text-signal-ink",
  verified: "bg-verified-wash text-verified-ink",
  alert: "bg-alert-wash text-alert-ink",
  ink: "bg-ink/[0.07] text-ink",
  brand: "bg-brand-wash text-brand-ink",
  sky: "bg-sky-wash text-sky-ink",
};

/* A state: a dot and a word, in the colour of what it means. */
export function Status({ tone = "neutral", children }: { tone?: Tone; children: ReactNode }) {
  return (
    <span className={cx("inline-flex items-center gap-1.5 rounded-full py-[3px] pr-2.5 pl-2 text-[12px] font-medium whitespace-nowrap", pill[tone])}>
      <span className={cx("h-1.5 w-1.5 shrink-0 rounded-full", dot[tone])} aria-hidden />
      {children}
    </span>
  );
}

const tagTone: Record<Tone, string> = {
  neutral: "bg-paper text-muted ring-1 ring-rule ring-inset",
  signal: "bg-signal-wash text-signal-ink",
  verified: "bg-verified-wash text-verified-ink",
  alert: "bg-alert-wash text-alert-ink",
  ink: "bg-ink text-white",
  brand: "bg-brand-wash text-brand-ink",
  sky: "bg-sky-wash text-sky-ink",
};

/* A category: a small quiet chip. */
export function Tag({ tone = "neutral", children }: { tone?: Tone; children: ReactNode }) {
  return (
    <span className={cx("inline-block rounded-md px-1.5 text-[11.5px] leading-[20px] font-medium whitespace-nowrap", tagTone[tone])}>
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
          className="num relative -top-[3px] ml-[3px] inline-grid h-[16px] min-w-[16px] place-items-center rounded-full bg-verified-wash px-[4px] text-[10px] leading-none font-semibold text-verified-ink no-underline transition-colors hover:bg-verified hover:text-white"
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
    <ol className="grid gap-1">
      {refs.map((r) => (
        <li key={r.n} id={`src-${r.n}`} className="flex gap-2.5 rounded-xl py-1.5">
          <span className="num mt-[2px] inline-grid h-[18px] min-w-[18px] place-items-center rounded-full bg-verified-wash px-[4px] text-[10.5px] leading-none font-semibold text-verified-ink">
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

/* A company or person mark: initials on a tint picked from the name, so the same name always looks the same. */
const monoTint = [
  "bg-brand-wash text-brand-ink",
  "bg-sky-wash text-sky-ink",
  "bg-verified-wash text-verified-ink",
  "bg-signal-wash text-signal-ink",
  "bg-pink-wash text-pink-ink",
  "bg-ink/[0.07] text-ink",
];

export function Mono({ name, size = 36, round }: { name: string; size?: number; round?: boolean }) {
  const words = name.replace(/[^A-Za-z0-9 ]/g, "").split(" ").filter(Boolean);
  const initials = ((words[0]?.[0] ?? "") + (words[1]?.[0] ?? words[0]?.[1] ?? "")).toUpperCase();
  const tint = monoTint[[...name].reduce((sum, ch) => sum + ch.charCodeAt(0), 0) % monoTint.length];
  return (
    <span
      aria-hidden
      className={cx("inline-grid shrink-0 place-items-center font-semibold tracking-[-0.01em]", round ? "rounded-full" : "rounded-[10px]", tint)}
      style={{ width: size, height: size, fontSize: Math.round(size * 0.36) }}
    >
      {initials}
    </span>
  );
}

/* An icon on a tinted square: marks what a row or tile is about. */
export function IconTile({ icon: Icon, tone = "brand", size = 36 }: { icon: LucideIcon; tone?: Tone; size?: number }) {
  return (
    <span aria-hidden className={cx("inline-grid shrink-0 place-items-center rounded-[10px]", pill[tone])} style={{ width: size, height: size }}>
      <Icon size={Math.round(size * 0.46)} strokeWidth={1.9} />
    </span>
  );
}

/* ----------------------------------------------------------------- figures */

const stroke: Record<"brand" | "sky" | "verified" | "signal" | "alert" | "ink", string> = {
  brand: "stroke-brand",
  sky: "stroke-sky",
  verified: "stroke-verified",
  signal: "stroke-signal",
  alert: "stroke-alert",
  ink: "stroke-ink",
};

type RingTone = keyof typeof stroke;

/* A ring that fills to a share of its target. It draws itself once when the page opens. */
export function Ring({
  value,
  max = 100,
  size = 40,
  width = 4,
  tone = "brand",
  track = "stroke-rule",
  label,
  children,
}: {
  value: number;
  max?: number;
  size?: number;
  width?: number;
  tone?: RingTone;
  track?: string;
  label?: string;
  children?: ReactNode;
}) {
  const r = (size - width) / 2;
  const c = 2 * Math.PI * r;
  const share = Math.max(0, Math.min(1, value / max));
  return (
    <span className="relative inline-grid shrink-0 place-items-center" style={{ width: size, height: size }} role={label ? "img" : undefined} aria-label={label}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="-rotate-90" aria-hidden>
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" strokeWidth={width} className={track} />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          strokeWidth={width}
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={c * (1 - share)}
          className={cx("ring-draw", stroke[tone])}
          style={{ "--ring-c": c } as CSSProperties}
        />
      </svg>
      {children !== undefined && <span className="absolute inset-0 grid place-items-center">{children}</span>}
    </span>
  );
}

export const fitTone = (value: number): RingTone => (value >= 80 ? "verified" : value >= 70 ? "brand" : "signal");

/* Fit with IMR's services, out of 100. Green is strong, violet is workable, amber needs a look. */
export function Fit({ value, size = 34 }: { value: number | null; size?: number }) {
  if (value === null) {
    return (
      <span
        title="Not assessed yet"
        className="inline-grid shrink-0 place-items-center rounded-full border-[1.5px] border-dashed border-rule-strong text-[12px] text-faint"
        style={{ width: size, height: size }}
      >
        <span aria-hidden>?</span>
        <span className="sr-only">Not assessed yet</span>
      </span>
    );
  }
  return (
    <Ring value={value} size={size} width={size > 40 ? 5 : 3.5} tone={fitTone(value)} label={`Fit ${value} of 100`}>
      <span className="num font-semibold" style={{ fontSize: Math.round(size * 0.34) }}>
        {value}
      </span>
    </Ring>
  );
}

/* Three bars: how sure the system is that the event is real. */
export function Confidence({ level }: { level: "High" | "Medium" | "Low" }) {
  const filled = level === "High" ? 3 : level === "Medium" ? 2 : 1;
  const colour = level === "High" ? "bg-verified" : level === "Medium" ? "bg-signal" : "bg-alert";
  return (
    <span className="inline-flex items-center gap-1.5 text-[13px] whitespace-nowrap">
      <span className="flex items-end gap-[2px]" aria-hidden>
        {[1, 2, 3].map((i) => (
          <span key={i} className={cx("w-[3.5px] rounded-full", i <= filled ? colour : "bg-rule-strong")} style={{ height: 4 + i * 3 }} />
        ))}
      </span>
      {level}
    </span>
  );
}

const fill = { ink: "bg-ink", signal: "bg-signal", verified: "bg-verified", alert: "bg-alert", brand: "brand-grad", sky: "bg-sky" };

export function Meter({ value, max, tone = "brand" }: { value: number; max: number; tone?: keyof typeof fill }) {
  return (
    <span className="block h-[7px] w-full overflow-hidden rounded-full bg-rule" aria-hidden>
      <span className={cx("bar-grow block h-full rounded-full", fill[tone])} style={{ width: `${Math.min(100, (value / max) * 100)}%` }} />
    </span>
  );
}

/* Target against actual, on one line. */
export function Progress({
  label,
  value,
  max,
  note,
  tone,
  prefix = "",
}: {
  label: ReactNode;
  value: number;
  max: number;
  note?: ReactNode;
  tone?: keyof typeof fill;
  prefix?: string;
}) {
  return (
    <div className="py-2.5">
      <div className="mb-2 flex items-baseline justify-between gap-3">
        <span className="text-[13px]">{label}</span>
        <span className="num text-[13px] whitespace-nowrap text-muted">
          <span className="font-semibold text-ink">
            {prefix}
            {value.toLocaleString("en-IN")}
          </span>{" "}
          of {prefix}
          {max.toLocaleString("en-IN")}
        </span>
      </div>
      <Meter value={value} max={max} tone={tone} />
      {note && <p className="mt-2 text-[12px] text-faint">{note}</p>}
    </div>
  );
}

/* A large figure with its label, for the top of a screen. */
export function Stat({ label, value, note, tone, flat }: { label: ReactNode; value: ReactNode; note?: ReactNode; tone?: Tone; flat?: boolean }) {
  return (
    <div className={cx("p-4", flat ? "rounded-[18px] bg-wash" : "rounded-2xl bg-paper shadow-card")}>
      <div className="flex items-center gap-1.5 text-[12.5px] text-muted">
        {tone && <span className={cx("h-1.5 w-1.5 rounded-full", dot[tone])} aria-hidden />}
        {label}
      </div>
      <div className="num mt-1.5 font-display text-[28px] leading-none font-semibold tracking-[-0.012em]">{value}</div>
      {note && <div className="mt-1.5 text-[12px] text-faint">{note}</div>}
    </div>
  );
}

/* ------------------------------------------------------------------ tables */

export const th = "px-3 pb-2.5 text-left text-[12px] font-medium text-faint whitespace-nowrap first:pl-0 last:pr-0";
export const td = "border-t border-rule px-3 py-3 align-top text-[13px] first:pl-0 last:pr-0";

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
        <div key={r.label} className={cx("grid gap-x-4 gap-y-0.5 border-t border-rule py-2.5 first:border-0 first:pt-0", !stack && "sm:grid-cols-[150px_1fr]")}>
          <dt className="text-[12.5px] text-muted">{r.label}</dt>
          <dd className="text-[13px]">{r.value}</dd>
        </div>
      ))}
    </dl>
  );
}

export function Note({ children, tone = "neutral" }: { children: ReactNode; tone?: "neutral" | "signal" | "verified" | "alert" }) {
  const cls = {
    neutral: "bg-paper text-muted ring-1 ring-rule ring-inset",
    signal: "bg-signal-wash text-signal-ink",
    verified: "bg-verified-wash text-verified-ink",
    alert: "bg-alert-wash text-alert-ink",
  }[tone];
  return <p className={cx("rounded-xl px-3.5 py-2.5 text-[13px] leading-relaxed", cls)}>{children}</p>;
}
