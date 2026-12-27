import { FlaskConical, Lightbulb } from "lucide-react";
import { typeLook } from "@/components/SignalType";
import { Button, IconTile, Meter, PageHeader, Ring, Section, Table, card, cx, td, th } from "@/components/ui";
import { signalTypes } from "@/lib/data";
import { experiment, suggestions, whatWorks } from "@/lib/modules";

const MIN_SAMPLE = 30;

export default function Learning() {
  const best = Math.max(...whatWorks.filter((w) => w.sent >= MIN_SAMPLE).map((w) => w.replies / w.sent));
  return (
    <>
      <PageHeader
        title="Learning Centre"
        lead="Every send, reply, meeting and proposal is recorded against the source, signal type, service and reference that produced it. The system proposes changes; a manager decides."
      />

      <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_380px]">
        <Section title="What works, by signal type" aside={`No rate is shown below ${MIN_SAMPLE} sends`}>
          <Table min={560}>
            <thead>
              <tr>
                <th className={th}>Signal type</th>
                <th className={cx(th, "text-right")}>Sent</th>
                <th className={cx(th, "text-right")}>Replies</th>
                <th className={cx(th, "w-44")}>Reply rate</th>
                <th className={cx(th, "text-right")}>Meetings</th>
              </tr>
            </thead>
            <tbody>
              {whatWorks.map((w) => {
                const key = signalTypes.find((t) => t.name === w.type)?.key;
                const look = key ? typeLook[key] : null;
                const rate = w.replies / w.sent;
                return (
                  <tr key={w.type}>
                    <td className={cx(td, "align-middle font-medium")}>
                      <span className="flex items-center gap-2.5">
                        {look && (
                          <span className={cx("grid h-7 w-7 shrink-0 place-items-center rounded-lg", look.wash)} aria-hidden>
                            <look.icon size={14} strokeWidth={2} className={look.text} />
                          </span>
                        )}
                        {w.type}
                      </span>
                    </td>
                    <td className={cx(td, "num text-right align-middle")}>{w.sent}</td>
                    <td className={cx(td, "num text-right align-middle")}>{w.replies}</td>
                    <td className={cx(td, "align-middle")}>
                      {w.sent < MIN_SAMPLE ? (
                        <span className="text-faint">Too few to rate</span>
                      ) : (
                        <span className="flex items-center gap-2.5">
                          <span className="num w-10 shrink-0 font-semibold">{(rate * 100).toFixed(1)}%</span>
                          <Meter value={rate} max={best} tone={rate === best ? "verified" : "brand"} />
                        </span>
                      )}
                    </td>
                    <td className={cx(td, "num text-right align-middle")}>{w.meetings}</td>
                  </tr>
                );
              })}
            </tbody>
          </Table>
          <p className="mt-3 text-[12px] text-faint">The same view exists by service, industry, contact role, channel, source and project reference.</p>
        </Section>

        <Section title="Experiment running" aside={experiment.step}>
          <div className="mb-3 flex items-center gap-2.5 text-[12.5px] text-muted">
            <IconTile icon={FlaskConical} tone="brand" size={30} />
            Two subject lines, sent in turn
          </div>
          <div className="grid gap-2.5">
            {[
              { label: "A", text: experiment.a, sent: experiment.sentA, tone: "brand" as const },
              { label: "B", text: experiment.b, sent: experiment.sentB, tone: "sky" as const },
            ].map((v) => (
              <div key={v.label} className={cx(card, "flex items-center gap-3.5")}>
                <Ring value={v.sent} max={experiment.need} size={46} width={5} tone={v.tone} label={`${v.sent} of ${experiment.need} sends`}>
                  <span className="text-[13px] font-semibold">{v.label}</span>
                </Ring>
                <div className="min-w-0">
                  <div className="text-[14px] leading-snug font-semibold tracking-[-0.005em]">{v.text}</div>
                  <div className="num mt-0.5 text-[12.5px] text-muted">
                    {v.sent} of {experiment.need} sends
                  </div>
                </div>
              </div>
            ))}
          </div>
          <p className="mt-3 text-[12px] text-faint">A winner is named only after {experiment.need} sends each, and applied only when you approve it.</p>
        </Section>
      </div>

      <Section title="Suggested changes" aside="Nothing here is applied automatically" className="mt-5">
        <ul className="grid gap-2.5">
          {suggestions.map((s) => (
            <li key={s.title} className={cx(card, "grid gap-x-5 gap-y-3 md:grid-cols-[auto_minmax(0,1fr)_auto] md:items-center")}>
              <IconTile icon={Lightbulb} tone="signal" size={38} />
              <div>
                <div className="text-[14.5px] leading-snug font-semibold tracking-[-0.005em]">{s.title}</div>
                <div className="mt-0.5 text-[13px] text-muted">{s.evidence}</div>
              </div>
              <div className="flex gap-2">
                <Button variant="primary">Accept</Button>
                <Button>Reject</Button>
              </div>
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
