import Link from "next/link";
import { Button, Confidence, Fit, Progress, Section, Tag, cx } from "@/components/ui";
import { dayParts, daysOld, needsYou, pipeline, signals, today, typeName, type Stage } from "@/lib/data";

const nextStep: Partial<Record<Stage, { label: string; path: (id: string) => string }>> = {
  "Awaiting approval": { label: "Approve the draft", path: (id) => `/signals/${id}/draft` },
  "Contact found": { label: "Write the email", path: (id) => `/signals/${id}` },
  Compatible: { label: "Find a contact", path: (id) => `/signals/${id}` },
  Replied: { label: "Read the reply", path: (id) => `/signals/${id}` },
};

export default function Today() {
  const queue = signals
    .filter((s) => s.fit !== null && nextStep[s.stage])
    .sort((a, b) => (b.fit ?? 0) - (a.fit ?? 0))
    .slice(0, 5);
  const peak = Math.max(...pipeline.map((p) => p.count));
  const { prospects, sends } = today;
  const drafts = needsYou[0].count;

  return (
    <>
      {/* The masthead: the day in one sentence. */}
      <header className="mb-9 border-b-2 border-ink pb-7">
        <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 text-[13px]">
          <span className="font-semibold">{today.date}</span>
          <span className="text-muted">
            Prospects worked: <span className="num font-semibold text-ink">{prospects.done} of {prospects.quota}</span>. India {prospects.india} of 25, international {prospects.international} of 25
          </span>
        </div>
        <h1 className="mt-4 max-w-4xl font-serif text-[30px] leading-[1.1] font-medium tracking-[-0.015em] text-balance sm:text-[42px]">
          {today.newSignals}&nbsp;new signals since yesterday. {drafts}&nbsp;drafts are waiting for your approval.
        </h1>
        <div className="mt-6 flex flex-wrap gap-2">
          <Button variant="primary" href="/signals/sg-1042/draft">
            Review the drafts
          </Button>
          <Button href="/signals">Open signals</Button>
        </div>
      </header>

      <div className="grid gap-x-12 gap-y-10 lg:grid-cols-[minmax(0,1fr)_288px]">
        <Section title="Work these first" aside="Ranked by fit, freshness, sources and contact readiness">
          <ol>
            {queue.map((s) => {
              const step = nextStep[s.stage]!;
              const { day, month } = dayParts(s.eventDate);
              return (
                <li key={s.id} className="grid grid-cols-[52px_minmax(0,1fr)] gap-x-4 gap-y-2 border-b border-rule py-4 last:border-0 sm:grid-cols-[52px_minmax(0,1fr)_auto]">
                  <div className={cx("border-l-[3px] pl-2.5", daysOld(s.eventDate) <= 7 ? "border-signal" : "border-rule-strong")}>
                    <div className="num font-serif text-[24px] leading-none font-medium">{day}</div>
                    <div className="mt-0.5 text-[12px] text-muted">{month}</div>
                  </div>
                  <div>
                    <div className="text-[13px] font-semibold">{s.company}</div>
                    <Link href={`/signals/${s.id}`} className="font-serif text-[18px] leading-snug decoration-rule-strong underline-offset-4 hover:underline">
                      {s.headline}
                    </Link>
                    <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[13px] text-muted">
                      <Tag>{typeName(s.type)}</Tag>
                      <span>{s.sources.length} sources</span>
                      <Confidence level={s.confidence} />
                      <span className="inline-flex items-center gap-2">
                        Fit <Fit value={s.fit} />
                      </span>
                    </div>
                  </div>
                  <div className="col-start-2 sm:col-start-3 sm:self-center">
                    <Link
                      href={step.path(s.id)}
                      className="text-[13px] font-semibold underline decoration-signal decoration-2 underline-offset-[5px] hover:decoration-ink"
                    >
                      {step.label}
                    </Link>
                  </div>
                </li>
              );
            })}
          </ol>
        </Section>

        <div className="grid content-start gap-9">
          <Section title="Waiting on you">
            <ul>
              {needsYou.map((n) => (
                <li key={n.label} className="border-b border-rule last:border-0">
                  <Link href={n.href} className="group flex items-baseline gap-3 py-2">
                    <span className={cx("num w-6 font-serif text-[20px] leading-none font-medium", n.tone === "alert" && "text-alert")}>{n.count}</span>
                    <span className="text-[13px] decoration-rule-strong underline-offset-4 group-hover:underline">{n.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </Section>

          <Section title="Limits today">
            <Progress label="Prospects worked" value={prospects.done} max={prospects.quota} tone="signal" />
            <Progress label="Emails sent from your mailbox" value={sends.done} max={sends.limit} />
          </Section>

          <Section title="Sources and spend" aside={<Link href="/knowledge-centre" className="underline decoration-rule-strong underline-offset-4">Knowledge Centre</Link>}>
            <p className="py-2 text-[13px]">
              {today.sourceStatus.map((s, i) => (
                <span key={s.label}>
                  <span className={cx("num font-semibold", s.label === "Failing" && "text-alert")}>{s.count}</span> {s.label.toLowerCase()}
                  {i < today.sourceStatus.length - 1 ? ", " : ""}
                </span>
              ))}
            </p>
            {today.spend.map((s) => (
              <Progress key={s.label} label={`${s.label}, this month`} value={s.used} max={s.cap} prefix={s.unit} />
            ))}
          </Section>
        </div>
      </div>

      <Section title="Signals by stage" aside="Where the work in hand is sitting" className="mt-10">
        <ol className="grid grid-cols-2 gap-x-6 gap-y-5 pt-2 sm:grid-cols-3 lg:grid-cols-6">
          {pipeline.map((p) => (
            <li key={p.stage}>
              <div className="num font-serif text-[30px] leading-none font-medium">{p.count}</div>
              <div className="mt-1 mb-2 text-[13px] text-muted">{p.stage}</div>
              <span className="block h-[5px] bg-rule" aria-hidden>
                <span
                  className={cx("block h-full", p.stage === "Awaiting approval" || p.stage === "New" ? "bg-signal" : p.stage === "Replied" ? "bg-verified" : "bg-ink")}
                  style={{ width: `${(p.count / peak) * 100}%` }}
                />
              </span>
            </li>
          ))}
        </ol>
      </Section>
    </>
  );
}
