import Link from "next/link";
import { ArrowUpRight, ChevronRight, Copy, MailCheck, MessageSquareReply, ShieldAlert, TriangleAlert } from "lucide-react";
import { Confidence, Fit, IconTile, Mono, Progress, Ring, cx } from "@/components/ui";
import { TypeChip } from "@/components/SignalType";
import { daysOld, needsYou, pipeline, shortDate, signals, today, type Stage } from "@/lib/data";
import { stageColors } from "@/lib/nav";

const nextStep: Partial<Record<Stage, { label: string; path: (id: string) => string }>> = {
  "Awaiting approval": { label: "Approve the draft", path: (id) => `/signals/${id}/draft` },
  "Contact found": { label: "Write the email", path: (id) => `/signals/${id}` },
  Compatible: { label: "Find a contact", path: (id) => `/signals/${id}` },
  Replied: { label: "Read the reply", path: (id) => `/signals/${id}` },
};

const needIcons = [MailCheck, MessageSquareReply, ShieldAlert, Copy, TriangleAlert];

const tile = "rounded-[20px] bg-wash p-5 md:p-6";
const tileTitle = "text-[14.5px] font-semibold tracking-[-0.005em]";

function dayLabel(start: string, offset: number) {
  const d = new Date(`${start}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + offset);
  return shortDate(d.toISOString().slice(0, 10));
}

export default function Today() {
  const queue = signals
    .filter((s) => s.fit !== null && nextStep[s.stage])
    .sort((a, b) => (b.fit ?? 0) - (a.fit ?? 0))
    .slice(0, 5);
  const { prospects, sends, trend } = today;
  const drafts = needsYou[0].count;
  const peak = Math.max(...trend);
  const found = trend.reduce((sum, n) => sum + n, 0);
  const inHand = pipeline.reduce((sum, p) => sum + p.count, 0);
  const watching = today.sourceStatus[0].count;

  return (
    <>
      <div className="mb-5 flex flex-wrap items-end justify-between gap-x-6 gap-y-1">
        <div>
          <p className="font-display text-[24px] leading-tight font-semibold tracking-[-0.012em]">Welcome back, Akshay</p>
          <p className="mt-0.5 text-[13.5px] text-muted">{today.date}</p>
        </div>
        <p className="text-[13px] text-muted">
          Prospects worked: India <span className="num font-semibold text-ink">{prospects.india}</span> of 25, international{" "}
          <span className="num font-semibold text-ink">{prospects.international}</span> of 25
        </p>
      </div>

      {/* The one loud thing on the screen: the day in a sentence, and the feed it came from. */}
      <section className="hero overflow-hidden rounded-[26px] px-6 py-7 text-white md:px-9 md:py-9">
        <div className="grid gap-9 lg:grid-cols-[minmax(0,1fr)_330px] lg:items-end">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full bg-white/10 py-1 pr-3 pl-2.5 text-[12.5px] font-medium text-white/90 ring-1 ring-white/10 ring-inset">
              <span className="live-dot text-[#7df0c4]" aria-hidden />
              Watching {watching} sources
            </p>
            <h1 className="mt-4 font-display text-[29px] leading-[1.1] font-semibold tracking-[-0.018em] sm:text-[38px]">
              <span className="xl:block">{today.newSignals}&nbsp;new signals since yesterday. </span>
              <span className="xl:block">{drafts}&nbsp;drafts are waiting for your approval.</span>
            </h1>
            <div className="mt-7 flex flex-wrap gap-2.5">
              <Link
                href="/signals/sg-1042/draft"
                className="inline-flex h-10 items-center gap-1.5 rounded-[11px] bg-white px-4 text-[13.5px] font-semibold text-ink shadow-[0_8px_24px_-8px_rgb(0_0_0/0.5)] transition-transform duration-150 hover:-translate-y-px"
              >
                Review the drafts
                <ArrowUpRight size={15} strokeWidth={2.2} aria-hidden />
              </Link>
              <Link
                href="/signals"
                className="inline-flex h-10 items-center rounded-[11px] bg-white/10 px-4 text-[13.5px] font-semibold text-white ring-1 ring-white/15 transition-colors duration-150 ring-inset hover:bg-white/[0.16]"
              >
                Open signals
              </Link>
            </div>
          </div>

          <figure className="rounded-[18px] bg-white/[0.07] p-4 ring-1 ring-white/10 ring-inset">
            <figcaption className="flex items-baseline justify-between gap-3">
              <span className="text-[12.5px] text-white/65">Signals found, last 14 days</span>
              <span className="num font-display text-[20px] leading-none font-semibold">{found}</span>
            </figcaption>
            <div className="mt-6 flex h-[104px] items-end gap-[5px]">
              {trend.map((n, i) => {
                const last = i === trend.length - 1;
                return (
                  <div key={i} className="relative flex h-full flex-1 items-end" title={`${n} signals, ${dayLabel(today.trendStart, i)}`}>
                    {last && (
                      <span className="num absolute right-0 left-0 text-center text-[11.5px] font-semibold" style={{ bottom: `calc(${(n / peak) * 100}% + 5px)` }}>
                        {n}
                      </span>
                    )}
                    <span
                      className={cx("bar-rise block w-full rounded-t-[5px] rounded-b-[2px]", last ? "bg-[linear-gradient(180deg,#c4b5ff,#8f72ff)]" : "bg-white/20")}
                      style={{ height: `${(n / peak) * 100}%`, animationDelay: `${i * 35}ms` }}
                    />
                  </div>
                );
              })}
            </div>
            <div className="mt-2 flex justify-between text-[11.5px] text-white/50">
              <span>{dayLabel(today.trendStart, 0)}</span>
              <span>Today</span>
            </div>
          </figure>
        </div>
      </section>

      {/* Everything in hand, as one bar split by stage. */}
      <section className={cx(tile, "mt-5")}>
        <div className="mb-4 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-0.5">
          <h2 className={tileTitle}>
            <span className="num">{inHand}</span> signals in hand
          </h2>
          <p className="text-[12.5px] text-muted">Where each one is sitting, from found to replied</p>
        </div>
        <div className="flex h-2.5 gap-[3px]" aria-hidden>
          {pipeline.map((p, i) => (
            <span key={p.stage} className="bar-grow rounded-full" style={{ flexGrow: p.count, background: stageColors[i], animationDelay: `${i * 60}ms` }} />
          ))}
        </div>
        <ol className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-6">
          {pipeline.map((p, i) => (
            <li key={p.stage}>
              <Link href="/signals" className="block rounded-2xl bg-paper p-3.5 shadow-card transition duration-150 hover:-translate-y-0.5 hover:shadow-lift">
                <span className="flex items-center gap-1.5 text-[12.5px] text-muted">
                  <span className="h-2 w-2 shrink-0 rounded-full" style={{ background: stageColors[i] }} aria-hidden />
                  <span className="truncate">{p.stage}</span>
                </span>
                <span className="num mt-2 block font-display text-[28px] leading-none font-semibold tracking-[-0.012em]">{p.count}</span>
                <span className="num mt-1.5 block text-[12px] text-faint">{Math.round((p.count / inHand) * 100)}% of the total</span>
              </Link>
            </li>
          ))}
        </ol>
      </section>

      <div className="mt-5 grid gap-5 lg:grid-cols-[minmax(0,1fr)_340px]">
        <section className={tile}>
          <div className="mb-4 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-0.5">
            <h2 className={tileTitle}>Work these first</h2>
            <p className="text-[12.5px] text-muted">Ranked by fit, freshness, sources and contact readiness</p>
          </div>
          <ol className="grid gap-2.5">
            {queue.map((s) => {
              const step = nextStep[s.stage]!;
              const age = daysOld(s.eventDate);
              return (
                <li
                  key={s.id}
                  className="relative flex flex-col gap-3 rounded-2xl bg-paper p-4 shadow-card transition duration-150 hover:-translate-y-0.5 hover:shadow-lift sm:flex-row sm:gap-4"
                >
                  <div className="flex min-w-0 flex-1 gap-3.5">
                    <Mono name={s.company} size={42} />
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-x-2.5 gap-y-0.5 text-[12.5px] text-muted">
                        <span className="font-semibold text-ink">{s.company}</span>
                        <span>
                          {s.city}, {s.country}
                        </span>
                        {age <= 7 ? (
                          <span className="inline-flex items-center gap-1.5 font-medium text-brand-ink">
                            <span className="live-dot" aria-hidden />
                            {age} days ago
                          </span>
                        ) : (
                          <span>{shortDate(s.eventDate)}</span>
                        )}
                      </div>
                      <Link href={`/signals/${s.id}`} className="mt-1 block text-[15.5px] leading-snug font-medium tracking-[-0.008em] after:absolute after:inset-0 after:rounded-2xl">
                        {s.headline}
                      </Link>
                      <div className="mt-2.5 flex flex-wrap items-center gap-x-3.5 gap-y-1.5 text-[12.5px] text-muted">
                        <TypeChip type={s.type} />
                        <span>{s.sources.length} sources</span>
                        <Confidence level={s.confidence} />
                      </div>
                    </div>
                  </div>
                  <div className="flex shrink-0 items-center justify-between gap-2.5 sm:flex-col sm:items-end">
                    <span className="flex items-center gap-2">
                      <span className="text-[12px] text-faint">Fit</span>
                      <Fit value={s.fit} size={42} />
                    </span>
                    <Link
                      href={step.path(s.id)}
                      className="relative z-10 inline-flex h-8 items-center gap-1 rounded-[9px] bg-brand-wash pr-2 pl-3 text-[12.5px] font-semibold text-brand-ink transition-colors duration-150 hover:bg-brand hover:text-white"
                    >
                      {step.label}
                      <ChevronRight size={14} strokeWidth={2.4} aria-hidden />
                    </Link>
                  </div>
                </li>
              );
            })}
          </ol>
        </section>

        <div className="grid content-start gap-5">
          <section className={cx(tile, "md:p-5")}>
            <h2 className={cx(tileTitle, "mb-3")}>Waiting on you</h2>
            <ul className="grid gap-1.5">
              {needsYou.map((n, i) => (
                <li key={n.label}>
                  <Link href={n.href} className="group flex items-center gap-3 rounded-[14px] bg-paper p-2.5 shadow-card transition duration-150 hover:shadow-lift">
                    <IconTile icon={needIcons[i]} tone={n.tone} size={34} />
                    <span className="flex-1 text-[13px] leading-snug">
                      <span className="num font-semibold">{n.count}</span> {n.label}
                    </span>
                    <ChevronRight size={15} className="shrink-0 text-faint transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-ink" aria-hidden />
                  </Link>
                </li>
              ))}
            </ul>
          </section>

          <section className={cx(tile, "md:p-5")}>
            <h2 className={cx(tileTitle, "mb-3")}>Limits today</h2>
            <div className="grid grid-cols-2 gap-2.5">
              {[
                { label: "Prospects worked", done: prospects.done, of: prospects.quota, tone: "brand" as const },
                { label: "Emails sent", done: sends.done, of: sends.limit, tone: "sky" as const },
              ].map((r) => (
                <div key={r.label} className="rounded-2xl bg-paper px-3 py-4 text-center shadow-card">
                  <Ring value={r.done} max={r.of} size={84} width={8} tone={r.tone} label={`${r.done} of ${r.of}`}>
                    <span className="num font-display text-[23px] leading-none font-semibold tracking-[-0.012em]">{r.done}</span>
                  </Ring>
                  <div className="mt-2.5 text-[12.5px] leading-tight font-medium">{r.label}</div>
                  <div className="num mt-0.5 text-[12px] text-faint">of {r.of}</div>
                </div>
              ))}
            </div>
          </section>

          <section className={cx(tile, "md:p-5")}>
            <div className="mb-3 flex items-baseline justify-between gap-3">
              <h2 className={tileTitle}>Sources and spend</h2>
              <Link href="/knowledge-centre" className="text-[12.5px] font-medium text-brand-ink underline-offset-4 hover:underline">
                Knowledge Centre
              </Link>
            </div>
            <ul className="grid grid-cols-4 gap-1.5">
              {today.sourceStatus.map((s) => (
                <li key={s.label} className="rounded-xl bg-paper px-1 py-2.5 text-center shadow-card">
                  <div className={cx("num font-display text-[19px] leading-none font-semibold", s.label === "Failing" && "text-alert", s.label === "Active" && "text-verified-ink")}>{s.count}</div>
                  <div className="mt-1 text-[11px] leading-tight text-muted">{s.label}</div>
                </li>
              ))}
            </ul>
            <div className="mt-2">
              {today.spend.map((s, i) => (
                <Progress key={s.label} label={`${s.label}, this month`} value={s.used} max={s.cap} prefix={s.unit} tone={i === 0 ? "brand" : "sky"} />
              ))}
            </div>
          </section>
        </div>
      </div>
    </>
  );
}
