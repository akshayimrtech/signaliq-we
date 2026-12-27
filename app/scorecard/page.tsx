import { Meter, Mono, Note, PageHeader, Ring, Section, Status, Table, cx, td, th } from "@/components/ui";
import { lakh } from "@/lib/data";
import { channelResults, month, weekly } from "@/lib/modules";

export default function Scorecard() {
  const onTarget = weekly.filter((w) => w.actual >= w.target).length;
  const bookingShare = Math.round((month.signed / month.bookingsTarget) * 100);
  const budgetShare = Math.round((month.spent / month.budget) * 100);
  const peak = Math.max(...channelResults.map((c) => c.prospects));

  return (
    <>
      <PageHeader
        title="Scorecard"
        lead="The Monday review: this week’s activity against target by owner, then what each channel turned into. Activity is only the first column; signed business is the last."
      />

      <div className="mb-5 grid gap-3 md:grid-cols-3">
        <div className="flex items-center gap-4 rounded-[18px] bg-wash p-4">
          <Ring value={month.signed} max={month.bookingsTarget} size={76} width={8} tone="verified" label={`${bookingShare}% of the bookings target`}>
            <span className="num font-display text-[18px] leading-none font-semibold tracking-[-0.012em]">{bookingShare}%</span>
          </Ring>
          <div>
            <div className="text-[12.5px] text-muted">Signed bookings, December</div>
            <div className="num mt-1 font-display text-[26px] leading-none font-semibold tracking-[-0.012em]">{lakh(month.signed)}</div>
            <div className="num mt-1 text-[12.5px] text-muted">of {lakh(month.bookingsTarget)}</div>
          </div>
        </div>
        <div className="flex items-center gap-4 rounded-[18px] bg-wash p-4">
          <Ring value={month.spent} max={month.budget} size={76} width={8} tone="brand" label={`${budgetShare}% of the budget spent`}>
            <span className="num font-display text-[18px] leading-none font-semibold tracking-[-0.012em]">{budgetShare}%</span>
          </Ring>
          <div>
            <div className="text-[12.5px] text-muted">Budget spent, December</div>
            <div className="num mt-1 font-display text-[26px] leading-none font-semibold tracking-[-0.012em]">₹{month.spent.toLocaleString("en-IN")}</div>
            <div className="num mt-1 text-[12.5px] text-muted">of ₹{month.budget.toLocaleString("en-IN")}, excluding salaries</div>
          </div>
        </div>
        <div className="flex items-center gap-4 rounded-[18px] bg-wash p-4">
          <Ring value={onTarget} max={weekly.length} size={76} width={8} tone="signal" label={`${onTarget} of ${weekly.length} weekly targets met`}>
            <span className="num font-display text-[18px] leading-none font-semibold tracking-[-0.012em]">
              {onTarget}/{weekly.length}
            </span>
          </Ring>
          <div>
            <div className="text-[12.5px] text-muted">Weekly targets met</div>
            <div className="num mt-1 font-display text-[26px] leading-none font-semibold tracking-[-0.012em]">
              {onTarget} of {weekly.length}
            </div>
            <div className="mt-1 text-[12.5px] text-muted">Week of 21 December</div>
          </div>
        </div>
      </div>

      <Section title="Week of 21 December" aside="Filled in from what the system recorded">
        <Table min={780}>
          <thead>
            <tr>
              <th className={th}>Measure</th>
              <th className={th}>Owner</th>
              <th className={cx(th, "text-right")}>Target</th>
              <th className={cx(th, "text-right")}>Actual</th>
              <th className={cx(th, "w-56")}>Progress</th>
              <th className={cx(th, "text-right")}>Gap</th>
            </tr>
          </thead>
          <tbody>
            {weekly.map((w) => {
              const gap = w.actual - w.target;
              const share = w.actual / w.target;
              return (
                <tr key={w.measure}>
                  <td className={cx(td, "align-middle font-medium")}>{w.measure}</td>
                  <td className={cx(td, "align-middle whitespace-nowrap")}>
                    <span className="flex items-center gap-2">
                      <Mono name={w.owner} size={24} round />
                      {w.owner}
                    </span>
                  </td>
                  <td className={cx(td, "num text-right align-middle text-muted")}>{w.target}</td>
                  <td className={cx(td, "num text-right align-middle font-semibold")}>{w.actual}</td>
                  <td className={cx(td, "align-middle")}>
                    <span className="flex items-center gap-2.5">
                      <Meter value={w.actual} max={w.target} tone={gap >= 0 ? "verified" : share >= 0.6 ? "brand" : "signal"} />
                      <span className="num w-9 shrink-0 text-right text-[12px] text-muted">{Math.round(share * 100)}%</span>
                    </span>
                  </td>
                  <td className={cx(td, "text-right align-middle")}>
                    {gap >= 0 ? <Status tone="verified">On target</Status> : <Status tone={share >= 0.6 ? "neutral" : "signal"}>{Math.abs(gap)} short</Status>}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </Table>
      </Section>

      <Section title="What each channel turned into" aside="Since 1 December" className="mt-5">
        <Table min={860}>
          <thead>
            <tr>
              <th className={th}>Channel</th>
              <th className={cx(th, "w-52")}>Reached</th>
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
                <td className={cx(td, "align-middle font-medium")}>{c.channel}</td>
                <td className={cx(td, "align-middle")}>
                  <span className="flex items-center gap-2.5">
                    <span className="num w-8 shrink-0 text-right font-semibold">{c.prospects}</span>
                    <Meter value={c.prospects} max={peak} tone="brand" />
                  </span>
                </td>
                <td className={cx(td, "num text-right align-middle")}>{c.replies}</td>
                <td className={cx(td, "num text-right align-middle")}>{c.qualified}</td>
                <td className={cx(td, "num text-right align-middle")}>{c.proposals}</td>
                <td className={cx(td, "text-right align-middle")}>
                  {c.won > 0 ? <Status tone="verified">{c.won} won</Status> : <span className="num text-faint">0</span>}
                </td>
                <td className={cx(td, "align-middle", c.baseline.startsWith("No") && "text-faint")}>{c.baseline}</td>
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
