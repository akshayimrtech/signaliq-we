import { Button, Note, PageHeader, Progress, Section, Status, Table, cx, td, th, type Tone } from "@/components/ui";
import { contactImport, reactivation } from "@/lib/modules";

const strengthTone: Record<string, Tone> = { Strong: "verified", Medium: "ink", Weak: "neutral" };

export default function Reactivation() {
  const c = contactImport;
  return (
    <>
      <PageHeader
        title="Reactivation"
        lead="Past clients, old enquiries and lost proposals. Every message refers to the work or the conversation on record, so nobody gets a blanket email."
        actions={<Button variant="primary">Import from Excel</Button>}
      />

      <div className="mb-10 grid gap-x-12 gap-y-8 lg:grid-cols-[minmax(0,1fr)_320px]">
        <Section title="Last import" aside={`${c.file}, sheet “${c.sheet}”`}>
          <dl className="grid grid-cols-2 gap-x-8 gap-y-4 pt-2 sm:grid-cols-4">
            {[
              { n: c.rows, label: "rows read", action: null },
              { n: c.matched, label: "matched by email or name", action: null },
              { n: c.doubtful, label: "doubtful matches", action: "Decide" },
              { n: c.toFix, label: "rows that cannot be used", action: "Open the fix list" },
            ].map((x) => (
              <div key={x.label}>
                <dd className="num font-serif text-[28px] leading-none font-medium">{x.n.toLocaleString("en-IN")}</dd>
                <dt className="mt-1 text-[13px] text-muted">{x.label}</dt>
                {x.action && (
                  <div className="mt-1">
                    <Button variant="link">{x.action}</Button>
                  </div>
                )}
              </div>
            ))}
          </dl>
          <p className="mt-4 max-w-2xl text-[12px] text-faint">
            A spreadsheet has no record ID, so rows are matched by email, then by company and contact name. A repeat import updates records and does not duplicate them.
          </p>
        </Section>

        <Section title="This week">
          <Progress label="Personal touches sent" value={11} max={25} tone="signal" />
          <div className="mt-2">
            <Note>
              The question every message ends on: “Are you planning an investment, expansion, acquisition or customer research project where IMR can help?”
            </Note>
          </div>
        </Section>
      </div>

      <Section title="Write to these next" aside="Ranked by service fit, strength of relationship and likely timing">
        <Table min={900}>
          <thead>
            <tr>
              <th className={th}>Contact</th>
              <th className={th}>Relationship</th>
              <th className={th}>Last work or conversation</th>
              <th className={th}>Strength</th>
              <th className={th}>Reason to write now</th>
              <th className={th}></th>
            </tr>
          </thead>
          <tbody>
            {reactivation.map((r) => (
              <tr key={r.contact}>
                <td className={td}>
                  <div className="font-medium">{r.contact}</div>
                  <div className="text-muted">{r.company}</div>
                </td>
                <td className={cx(td, "whitespace-nowrap")}>{r.segment}</td>
                <td className={cx(td, "max-w-[220px]")}>{r.last}</td>
                <td className={td}>
                  <Status tone={strengthTone[r.strength]}>{r.strength}</Status>
                </td>
                <td className={cx(td, "max-w-[260px]")}>{r.reason}</td>
                <td className={cx(td, "text-right whitespace-nowrap")}>
                  <Button variant="link">Draft the message</Button>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      </Section>
    </>
  );
}
