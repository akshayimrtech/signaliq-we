import { Button, Meter, PageHeader, Section, Table, cx, td, th } from "@/components/ui";
import { experiment, suggestions, whatWorks } from "@/lib/modules";

const MIN_SAMPLE = 30;

export default function Learning() {
  return (
    <>
      <PageHeader
        title="Learning Centre"
        lead="Every send, reply, meeting and proposal is recorded against the source, signal type, service and reference that produced it. The system proposes changes; a manager decides."
      />

      <div className="grid gap-x-12 gap-y-10 lg:grid-cols-[minmax(0,1fr)_360px]">
        <Section title="What works, by signal type" aside={`No rate is shown below ${MIN_SAMPLE} sends`}>
          <Table min={560}>
            <thead>
              <tr>
                <th className={th}>Signal type</th>
                <th className={cx(th, "text-right")}>Sent</th>
                <th className={cx(th, "text-right")}>Replies</th>
                <th className={cx(th, "text-right")}>Reply rate</th>
                <th className={cx(th, "text-right")}>Meetings</th>
              </tr>
            </thead>
            <tbody>
              {whatWorks.map((w) => (
                <tr key={w.type}>
                  <td className={cx(td, "font-medium")}>{w.type}</td>
                  <td className={cx(td, "num text-right")}>{w.sent}</td>
                  <td className={cx(td, "num text-right")}>{w.replies}</td>
                  <td className={cx(td, "num text-right", w.sent < MIN_SAMPLE ? "text-faint" : "font-semibold")}>
                    {w.sent < MIN_SAMPLE ? "Too few to rate" : `${((w.replies / w.sent) * 100).toFixed(1)}%`}
                  </td>
                  <td className={cx(td, "num text-right")}>{w.meetings}</td>
                </tr>
              ))}
            </tbody>
          </Table>
          <p className="mt-3 text-[12px] text-faint">The same view exists by service, industry, contact role, channel, source and project reference.</p>
        </Section>

        <Section title="Experiment running" aside={experiment.step}>
          {[
            { label: "A", text: experiment.a, sent: experiment.sentA },
            { label: "B", text: experiment.b, sent: experiment.sentB },
          ].map((v) => (
            <div key={v.label} className="border-b border-rule py-3">
              <div className="flex items-baseline gap-3">
                <span className="text-[12px] font-semibold">{v.label}</span>
                <span className="font-serif text-[17px] leading-snug">{v.text}</span>
              </div>
              <div className="mt-2 flex items-center gap-3">
                <span className="flex-1">
                  <Meter value={v.sent} max={experiment.need} tone="signal" />
                </span>
                <span className="num text-[12px] text-muted">
                  {v.sent} of {experiment.need} sends
                </span>
              </div>
            </div>
          ))}
          <p className="mt-3 text-[12px] text-faint">A winner is named only after {experiment.need} sends each, and applied only when you approve it.</p>
        </Section>
      </div>

      <Section title="Suggested changes" aside="Nothing here is applied automatically" className="mt-10">
        <ul>
          {suggestions.map((s) => (
            <li key={s.title} className="grid gap-x-8 gap-y-2 border-b border-rule py-3.5 last:border-0 md:grid-cols-[minmax(0,1fr)_auto] md:items-center">
              <div>
                <div className="font-serif text-[18px] leading-snug">{s.title}</div>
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
