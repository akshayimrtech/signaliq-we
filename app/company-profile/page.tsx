import { Button, PageHeader, Progress, Section, Status, Table, cx, td, th } from "@/components/ui";
import { profileSections, segments, services } from "@/lib/modules";

const focus = [
  { name: "Feasibility", target: 50, actual: 58 },
  { name: "Commercial due diligence", target: 30, actual: 27 },
  { name: "Primary research", target: 20, actual: 15 },
];

export default function CompanyProfile() {
  const missing = services.filter((s) => !s.angle).length;
  return (
    <>
      <PageHeader
        title="Company Profile"
        lead="Everything about Introspective Market Research that the system may say. The service to pitch, the proof to cite and the price rules all come from here, and from nowhere else."
        actions={<Button>Try a signal against the profile</Button>}
      />

      <div className="grid gap-x-12 gap-y-10 lg:grid-cols-[300px_minmax(0,1fr)]">
        <div className="grid content-start gap-9">
          <Section title="Completeness">
            <Progress label="Fields filled" value={74} max={100} note="A gap here is a sentence the system cannot write." />
          </Section>
          <Section title="Sections">
            <ul>
              {profileSections.map((s) => (
                <li key={s.name} className="border-b border-rule py-2 last:border-0">
                  <div className="text-[13px] font-medium">{s.name}</div>
                  <Status tone={s.state === "Complete" ? "verified" : "signal"}>{s.state}</Status>
                </li>
              ))}
            </ul>
          </Section>
        </div>

        <div className="grid min-w-0 content-start gap-10">
          <Section title="Service catalogue" aside={`${services.length} services, ${missing} without a pitch angle`}>
            <Table min={640}>
              <thead>
                <tr>
                  <th className={th}>Service</th>
                  <th className={th}>Pitched when the signal is</th>
                  <th className={th}>Pitch angle</th>
                </tr>
              </thead>
              <tbody>
                {services.map((s) => (
                  <tr key={s.id}>
                    <td className={td}>
                      <span className="font-serif text-[17px] leading-snug">{s.name}</span>
                      <span className="num ml-2 text-[12px] text-faint">{s.id}</span>
                    </td>
                    <td className={cx(td, "max-w-[240px]")}>{s.triggers}</td>
                    <td className={cx(td, "whitespace-nowrap")}>
                      {s.angle ? <Status tone="verified">Written</Status> : <Button variant="link">Write it</Button>}
                    </td>
                  </tr>
                ))}
              </tbody>
            </Table>
            <p className="mt-3 max-w-2xl text-[12px] text-faint">The system pitches a service only in the catalogue’s own words. A service with no pitch angle can be matched but not written about.</p>
          </Section>

          <Section title="Target segments" aside="Hospitality is excluded">
            <Table min={600}>
              <thead>
                <tr>
                  <th className={th}>Segment</th>
                  <th className={th}>Decision-makers</th>
                  <th className={th}>Lead service</th>
                </tr>
              </thead>
              <tbody>
                {segments.map((s) => (
                  <tr key={s.name}>
                    <td className={cx(td, "font-medium")}>{s.name}</td>
                    <td className={td}>{s.who}</td>
                    <td className={td}>{s.lead}</td>
                  </tr>
                ))}
              </tbody>
            </Table>
          </Section>

          <Section title="Service focus" aside="Share of prospecting effort: target against the last 30 days">
            <Table min={480}>
              <thead>
                <tr>
                  <th className={th}>Service line</th>
                  <th className={cx(th, "text-right")}>Target</th>
                  <th className={cx(th, "text-right")}>Actual</th>
                  <th className={th}></th>
                </tr>
              </thead>
              <tbody>
                {focus.map((f) => (
                  <tr key={f.name}>
                    <td className={cx(td, "font-medium")}>{f.name}</td>
                    <td className={cx(td, "num text-right")}>{f.target}%</td>
                    <td className={cx(td, "num text-right font-semibold")}>{f.actual}%</td>
                    <td className={cx(td, "w-56")}>
                      <span className="relative block h-[5px] bg-rule">
                        <span className="block h-full bg-ink" style={{ width: `${f.actual}%` }} />
                        <span className="absolute -top-[3px] h-[11px] w-[2px] bg-signal" style={{ left: `${f.target}%` }} title="Target" />
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </Table>
          </Section>
        </div>
      </div>
    </>
  );
}
