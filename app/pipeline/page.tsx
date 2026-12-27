import { Fragment } from "react";
import { Button, Meter, PageHeader, Section, Table, Tag, cx, td, th } from "@/components/ui";
import { lakh } from "@/lib/data";
import { gate, money, opportunities, pipelineStages } from "@/lib/modules";

export default function Pipeline() {
  const open = opportunities.filter((o) => o.stage !== "Signed");
  const openValue = open.reduce((n, o) => n + o.value, 0);
  const figures = [
    { label: "Target this month", value: lakh(money.target), note: "Signed bookings" },
    { label: "Signed", value: lakh(money.signed), note: `${Math.round((money.signed / money.target) * 100)}% of target` },
    { label: "Invoiced", value: lakh(money.invoiced), note: "Advance, 50%" },
    { label: "Cash received", value: lakh(money.cash), note: "Against invoices" },
    { label: "Open pipeline", value: lakh(openValue), note: `${open.length} opportunities` },
  ];

  return (
    <>
      <PageHeader
        title="Pipeline"
        lead="A lead becomes an opportunity only when the qualification form is complete. Bookings, invoices and cash are counted separately."
        actions={<Button variant="primary">Qualify a lead</Button>}
      />

      <dl className="mb-3 grid grid-cols-2 gap-x-8 gap-y-5 border-y-2 border-ink py-4 sm:grid-cols-3 lg:grid-cols-5">
        {figures.map((f, i) => (
          <div key={f.label}>
            <dt className="text-[12px] text-muted">{f.label}</dt>
            <dd className={cx("num mt-0.5 font-serif text-[28px] leading-tight font-medium", i === 1 && "text-verified-ink")}>{f.value}</dd>
            <div className="text-[12px] text-faint">{f.note}</div>
          </div>
        ))}
      </dl>
      <div className="mb-10">
        <Meter value={money.signed} max={money.target} tone="verified" />
      </div>

      <div className="grid gap-x-12 gap-y-10 lg:grid-cols-[minmax(0,1fr)_300px]">
        <Section title="Opportunities" aside="Grouped by stage">
          <Table min={720}>
            <thead>
              <tr>
                <th className={th}>Client</th>
                <th className={th}>Service</th>
                <th className={th}>Came from</th>
                <th className={cx(th, "text-right")}>Value</th>
                <th className={th}>Close</th>
                <th className={th}>Next action</th>
              </tr>
            </thead>
            <tbody>
              {pipelineStages.map((stage) => {
                const rows = opportunities.filter((o) => o.stage === stage);
                if (rows.length === 0) return null;
                const sum = rows.reduce((n, o) => n + o.value, 0);
                return (
                  <Fragment key={stage}>
                    <tr>
                      <th colSpan={6} scope="rowgroup" className="border-b border-rule bg-wash px-3 py-1.5 text-left text-[12px] font-semibold">
                        {stage}
                        <span className="num ml-2 font-normal text-muted">{lakh(sum)}</span>
                      </th>
                    </tr>
                    {rows.map((o) => (
                      <tr key={o.company}>
                        <td className={cx(td, "!pl-3 font-medium")}>{o.company}</td>
                        <td className={td}>{o.service}</td>
                        <td className={td}>
                          <Tag>{o.channel}</Tag>
                        </td>
                        <td className={cx(td, "num text-right font-semibold whitespace-nowrap")}>{lakh(o.value)}</td>
                        <td className={cx(td, "num whitespace-nowrap")}>{o.close}</td>
                        <td className={cx(td, "max-w-[200px]", (o.next.startsWith("Set") || o.next.includes("follow up")) && "text-signal-ink")}>{o.next}</td>
                      </tr>
                    ))}
                  </Fragment>
                );
              })}
            </tbody>
          </Table>
        </Section>

        <Section title="Waiting at the gate" aside="Not opportunities yet">
          <ul>
            {gate.map((g) => (
              <li key={g.lead} className="border-b border-rule py-3 last:border-0">
                <div className="flex items-baseline justify-between gap-3">
                  <span className="text-[13px] font-medium">{g.lead}</span>
                  <span className="num text-[12px] text-muted">
                    {g.have} of {g.of} recorded
                  </span>
                </div>
                <div className="my-2">
                  <Meter value={g.have} max={g.of} tone="signal" />
                </div>
                <p className="text-[12px] text-muted">Still needed: {g.missing.join(", ").toLowerCase()}.</p>
                <div className="mt-1.5">
                  <Button variant="link">Open the form</Button>
                </div>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-[12px] text-faint">The form is filled in from the dossier first. You confirm each line. Purchasing capacity is recorded with its evidence or marked unknown.</p>
        </Section>
      </div>
    </>
  );
}
