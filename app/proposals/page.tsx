import Link from "next/link";
import { Button, PageHeader, Section, Status, Table, cx, td, th } from "@/components/ui";
import { lakh } from "@/lib/data";
import { proposals } from "@/lib/modules";

export default function Proposals() {
  return (
    <>
      <PageHeader
        title="Proposals"
        lead="From what the client asked for to a signed acceptance. Claude writes the draft from the confirmed requirement; you set the fee and approve every send."
        actions={<Button variant="primary">Start from a requirement</Button>}
      />

      <Section title="In work" aside={`${proposals.length} documents`}>
        <Table min={900}>
          <thead>
            <tr>
              <th className={th}>Client and document</th>
              <th className={th}>Service</th>
              <th className={cx(th, "text-right")}>Fee</th>
              <th className={th}>Status</th>
              <th className={th}>Last activity</th>
            </tr>
          </thead>
          <tbody>
            {proposals.map((p) => (
              <tr key={p.id} className="group hover:bg-wash/60">
                <td className={td}>
                  <Link href={`/proposals/${p.id}`} className="font-serif text-[17px] leading-snug decoration-rule-strong underline-offset-4 group-hover:underline">
                    {p.client}
                  </Link>
                  <div className="text-[12px] text-faint">
                    {p.kind} <span className="num">{p.ref}</span>
                  </div>
                </td>
                <td className={td}>{p.service}</td>
                <td className={cx(td, "num text-right whitespace-nowrap", p.fee === null ? "text-faint" : "font-semibold")}>{p.fee === null ? "Not set" : lakh(p.fee)}</td>
                <td className={td}>
                  <Status tone={p.tone}>{p.status}</Status>
                </td>
                <td className={cx(td, "text-muted")}>{p.activity}</td>
              </tr>
            ))}
          </tbody>
        </Table>
        <p className="mt-3 text-[12px] text-faint">Fees are visible to managers and the commercial owner only.</p>
      </Section>
    </>
  );
}
