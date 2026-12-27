import { Check, CircleDashed } from "lucide-react";
import { Button, PageHeader, Ring, Section, Status, Table, cx, td, th } from "@/components/ui";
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

      <div className="grid gap-5 lg:grid-cols-[300px_minmax(0,1fr)]">
        <div className="grid content-start gap-5">
          <Section title="Completeness">
            <div className="flex items-center gap-4">
              <Ring value={74} size={84} width={8} tone="brand" label="74% of profile fields filled">
                <span className="num font-display text-[22px] leading-none font-semibold tracking-[-0.012em]">74%</span>
              </Ring>
              <p className="text-[13px] leading-snug text-muted">of fields filled. A gap here is a sentence the system cannot write.</p>
            </div>
          </Section>
          <Section title="Sections">
            <ul className="grid gap-1.5">
              {profileSections.map((s) => {
                const done = s.state === "Complete";
                return (
                  <li key={s.name} className="flex items-start gap-2.5 rounded-xl bg-paper px-3 py-2.5 shadow-card">
                    <span className={cx("mt-[1px] grid h-5 w-5 shrink-0 place-items-center rounded-full", done ? "bg-verified text-white" : "bg-signal-wash text-signal-ink")} aria-hidden>
                      {done ? <Check size={12} strokeWidth={3} /> : <CircleDashed size={12} strokeWidth={2.6} />}
                    </span>
                    <span>
                      <span className="block text-[13px] leading-snug font-medium">{s.name}</span>
                      <span className={cx("block text-[12px]", done ? "text-muted" : "text-signal-ink")}>{s.state}</span>
                    </span>
                  </li>
                );
              })}
            </ul>
          </Section>
        </div>

        <div className="grid min-w-0 content-start gap-5">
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
                      <span className="text-[14px] leading-snug font-semibold tracking-[-0.005em]">{s.name}</span>
                      <span className="num ml-2 rounded-md bg-paper px-1.5 py-0.5 text-[11.5px] text-muted ring-1 ring-rule ring-inset">{s.id}</span>
                    </td>
                    <td className={cx(td, "max-w-[240px]")}>{s.triggers}</td>
                    <td className={cx(td, "whitespace-nowrap")}>
                      {s.angle ? <Status tone="verified">Written</Status> : <Button variant="soft">Write it</Button>}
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
                      <span className="relative block h-[7px] rounded-full bg-rule">
                        <span className="brand-grad bar-grow block h-full rounded-full" style={{ width: `${f.actual}%` }} />
                        <span className="absolute -top-[4px] h-[15px] w-[3px] rounded-full bg-ink ring-2 ring-wash" style={{ left: `${f.target}%` }} title="Target" />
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
