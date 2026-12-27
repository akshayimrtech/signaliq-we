import { Meter, Note, PageHeader, Progress, Section, Table, cx, td, th } from "@/components/ui";
import { lakh } from "@/lib/data";
import { channelResults, month, weekly } from "@/lib/modules";

export default function Scorecard() {
  return (
    <>
      <PageHeader
        title="Scorecard"
        lead="The Monday review: this week’s activity against target by owner, then what each channel turned into. Activity is only the first column; signed business is the last."
      />

      <div className="mb-10 grid gap-x-12 gap-y-2 border-y-2 border-ink py-3 sm:grid-cols-2">
        <div>
          <div className="mb-1.5 flex items-baseline justify-between gap-3">
            <span className="text-[13px]">Signed bookings, December</span>
            <span className="num font-serif text-[24px] leading-none font-medium">
              {lakh(month.signed)} <span className="font-sans text-[13px] font-normal text-muted">of {lakh(month.bookingsTarget)}</span>
            </span>
          </div>
          <Meter value={month.signed} max={month.bookingsTarget} tone="verified" />
        </div>
        <Progress label="Budget spent, December (excluding salaries)" value={month.spent} max={month.budget} prefix="₹" />
      </div>

      <Section title="Week of 21 December" aside="Filled in from what the system recorded">
        <Table min={760}>
          <thead>
            <tr>
              <th className={th}>Measure</th>
              <th className={th}>Owner</th>
              <th className={cx(th, "text-right")}>Target</th>
              <th className={cx(th, "text-right")}>Actual</th>
              <th className={cx(th, "text-right")}>Gap</th>
              <th className={th}></th>
            </tr>
          </thead>
          <tbody>
            {weekly.map((w) => {
              const gap = w.actual - w.target;
              return (
                <tr key={w.measure}>
                  <td className={cx(td, "font-medium")}>{w.measure}</td>
                  <td className={cx(td, "whitespace-nowrap")}>{w.owner}</td>
                  <td className={cx(td, "num text-right")}>{w.target}</td>
                  <td className={cx(td, "num text-right font-semibold")}>{w.actual}</td>
                  <td className={cx(td, "num text-right", gap < 0 ? "text-alert" : "text-verified-ink")}>{gap === 0 ? "On target" : gap}</td>
                  <td className={cx(td, "w-48")}>
                    <Meter value={w.actual} max={w.target} tone={gap < 0 ? "signal" : "verified"} />
                  </td>
                </tr>
              );
            })}
          </tbody>
        </Table>
      </Section>

      <Section title="What each channel turned into" aside="Since 1 December" className="mt-10">
        <Table min={820}>
          <thead>
            <tr>
              <th className={th}>Channel</th>
              <th className={cx(th, "text-right")}>Reached</th>
              <th className={cx(th, "text-right")}>Replies</th>
              <th className={cx(th, "text-right")}>Qualified</th>
              <th className={cx(th, "text-right")}>Proposals</th>
              <th className={cx(th, "text-right")}>Won</th>
              <th className={th}>Starting benchmark</th>
            </tr>
          </thead>
          <tbody>
            {channelResults.map((c) => (
              <tr key={c.channel}>
                <td className={cx(td, "font-medium")}>{c.channel}</td>
                <td className={cx(td, "num text-right")}>{c.prospects}</td>
                <td className={cx(td, "num text-right")}>{c.replies}</td>
                <td className={cx(td, "num text-right")}>{c.qualified}</td>
                <td className={cx(td, "num text-right")}>{c.proposals}</td>
                <td className={cx(td, "num text-right font-semibold", c.won > 0 && "text-verified-ink")}>{c.won}</td>
                <td className={cx(td, c.baseline.startsWith("No") && "text-faint")}>{c.baseline}</td>
              </tr>
            ))}
          </tbody>
        </Table>
        <div className="mt-4 max-w-2xl">
          <Note>These targets are planning numbers, not proven conversion rates. The 30, 60 and 90-day reviews compare channels on qualified pipeline and wins for the time and money each took.</Note>
        </div>
      </Section>
    </>
  );
}
