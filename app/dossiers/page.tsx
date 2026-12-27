import Link from "next/link";
import { Meter, PageHeader, Progress, Section, Status, Table, cx, td, th } from "@/components/ui";
import { shortDate } from "@/lib/data";
import { dossierList } from "@/lib/modules";

export default function Dossiers() {
  return (
    <>
      <PageHeader
        title="Dossiers"
        lead="A researched file on every company the system works on. Every fact carries its source. What was looked for and not found is left blank, never guessed."
      />

      <div className="mb-9 grid gap-x-12 gap-y-2 sm:grid-cols-2 lg:max-w-3xl">
        <Progress label="Research spend this month" value={5870} max={6000} prefix="₹" tone="signal" note="At the cap a dossier is queued, not dropped." />
        <Progress label="Dossiers built of companies with a matching signal" value={6} max={7} />
      </div>

      <Section title="Companies" aside={`${dossierList.length} dossiers`}>
        <Table min={860}>
          <thead>
            <tr>
              <th className={th}>Company</th>
              <th className={th}>Target segment</th>
              <th className={th}>Complete</th>
              <th className={th}>State</th>
              <th className={th}>Last change</th>
              <th className={th}>Updated</th>
            </tr>
          </thead>
          <tbody>
            {dossierList.map((d) => (
              <tr key={d.id} className="group hover:bg-wash/60">
                <td className={td}>
                  <Link href={`/dossiers/${d.id}`} className="font-serif text-[17px] leading-snug decoration-rule-strong underline-offset-4 group-hover:underline">
                    {d.company}
                  </Link>
                  <div className="text-[12px] text-faint">{d.city}</div>
                </td>
                <td className={cx(td, d.segment.startsWith("Not") && "text-faint")}>{d.segment}</td>
                <td className={cx(td, "w-36")}>
                  <div className="flex items-center gap-2">
                    <span className="num w-9 font-semibold">{d.completeness}%</span>
                    <span className="w-16">
                      <Meter value={d.completeness} max={100} />
                    </span>
                  </div>
                </td>
                <td className={td}>
                  <Status tone={d.state === "Current" ? "verified" : "signal"}>{d.state}</Status>
                </td>
                <td className={td}>{d.lastChange}</td>
                <td className={cx(td, "num whitespace-nowrap")}>{shortDate(d.updated)}</td>
              </tr>
            ))}
          </tbody>
        </Table>
      </Section>
    </>
  );
}
