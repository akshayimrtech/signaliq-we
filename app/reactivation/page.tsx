import { FileSpreadsheet } from "lucide-react";
import { Button, Mono, Note, PageHeader, Ring, Section, Status, Table, card, cx, td, th, type Tone } from "@/components/ui";
import { contactImport, reactivation } from "@/lib/modules";

const strengthTone: Record<string, Tone> = { Strong: "verified", Medium: "sky", Weak: "neutral" };
const touches = { sent: 11, target: 25 };

export default function Reactivation() {
  const c = contactImport;
  return (
    <>
      <PageHeader
        title="Reactivation"
        lead="Past clients, old enquiries and lost proposals. Every message refers to the work or the conversation on record, so nobody gets a blanket email."
        actions={
          <Button variant="primary">
            <FileSpreadsheet size={15} aria-hidden />
            Import from Excel
          </Button>
        }
      />

      <div className="mb-5 grid gap-5 lg:grid-cols-[minmax(0,1fr)_340px]">
        <Section title="Last import" aside={`${c.file}, sheet “${c.sheet}”`}>
          <dl className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
            {[
              { n: c.rows, label: "Rows read", action: null, dot: "bg-faint" },
              { n: c.matched, label: "Matched by email or name", action: null, dot: "bg-verified" },
              { n: c.doubtful, label: "Doubtful matches", action: "Decide", dot: "bg-signal" },
              { n: c.toFix, label: "Rows that cannot be used", action: "Open the fix list", dot: "bg-alert" },
            ].map((x) => (
              <div key={x.label} className={cx(card, "flex flex-col")}>
                <dt className="flex items-start gap-1.5 text-[12.5px] leading-snug text-muted">
                  <span className={cx("mt-[6px] h-1.5 w-1.5 shrink-0 rounded-full", x.dot)} aria-hidden />
                  {x.label}
                </dt>
                <dd className="num mt-2 font-display text-[28px] leading-none font-semibold tracking-[-0.012em]">{x.n.toLocaleString("en-IN")}</dd>
                {x.action && (
                  <div className="mt-2 text-[12.5px]">
                    <Button variant="link">{x.action}</Button>
                  </div>
                )}
              </div>
            ))}
          </dl>
          <p className="mt-4 max-w-2xl text-[12.5px] text-faint">
            A spreadsheet has no record ID, so rows are matched by email, then by company and contact name. A repeat import updates records and does not duplicate them.
          </p>
        </Section>

        <Section title="This week">
          <div className={cx(card, "flex items-center gap-4")}>
            <Ring value={touches.sent} max={touches.target} size={64} width={7} tone="sky" label={`${touches.sent} of ${touches.target} touches sent`}>
              <span className="num font-display text-[19px] leading-none font-semibold tracking-[-0.012em]">{touches.sent}</span>
            </Ring>
            <div>
              <div className="text-[13.5px] font-semibold">Personal touches sent</div>
              <div className="num text-[12.5px] text-muted">
                {touches.sent} of {touches.target} this week
              </div>
            </div>
          </div>
          <div className="mt-3">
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
                  <span className="flex items-center gap-2.5">
                    <Mono name={r.contact} size={32} round />
                    <span>
                      <span className="block font-medium">{r.contact}</span>
                      <span className="block text-muted">{r.company}</span>
                    </span>
                  </span>
                </td>
                <td className={cx(td, "whitespace-nowrap")}>{r.segment}</td>
                <td className={cx(td, "max-w-[220px]")}>{r.last}</td>
                <td className={td}>
                  <Status tone={strengthTone[r.strength]}>{r.strength}</Status>
                </td>
                <td className={cx(td, "max-w-[260px]")}>{r.reason}</td>
                <td className={cx(td, "text-right whitespace-nowrap")}>
                  <Button variant="soft">Draft the message</Button>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      </Section>
    </>
  );
}
