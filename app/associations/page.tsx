import { Button, Mono, PageHeader, Ring, Section, Status, Table, cx, td, th, type Tone } from "@/components/ui";
import { associationTargets, associations, sessions } from "@/lib/modules";

const statusTone: Record<string, Tone> = {
  "Session agreed": "verified",
  Approached: "sky",
  "Contact to find": "signal",
  "Not started": "neutral",
};

export default function Associations() {
  return (
    <>
      <PageHeader
        title="Associations"
        lead="Associations and business networks give a room full of the right people. The ask is a session slot; the follow-up goes to those who came."
        actions={<Button variant="primary">Plan a session</Button>}
      />

      <div className="mb-5 grid gap-3 sm:grid-cols-2">
        {associationTargets.map((t) => (
          <div key={t.label} className="flex items-center gap-4 rounded-[18px] bg-wash p-4">
            <Ring value={t.value} max={t.max} size={60} width={6.5} tone={t.value >= t.max ? "verified" : "sky"} label={`${t.value} of ${t.max}`}>
              <span className="num font-display text-[17px] leading-none font-semibold tracking-[-0.012em]">{t.value}</span>
            </Ring>
            <div>
              <div className="text-[13.5px] leading-snug font-semibold">{t.label}</div>
              <div className="num text-[12.5px] text-muted">
                {t.value} of a target of {t.max}
              </div>
            </div>
          </div>
        ))}
      </div>

      <Section title="Knowledge sessions" aside="Each topic is tied to one service">
        <Table min={860}>
          <thead>
            <tr>
              <th className={th}>Topic</th>
              <th className={th}>Host</th>
              <th className={th}>Date</th>
              <th className={cx(th, "text-right")}>Registered</th>
              <th className={cx(th, "text-right")}>Attended</th>
              <th className={th}>State</th>
            </tr>
          </thead>
          <tbody>
            {sessions.map((s) => (
              <tr key={s.topic}>
                <td className={td}>
                  <div className="text-[14px] leading-snug font-semibold tracking-[-0.005em]">{s.topic}</div>
                  <div className="mt-0.5 text-[12.5px] text-muted">Leads to: {s.service}</div>
                </td>
                <td className={td}>{s.host}</td>
                <td className={cx(td, "whitespace-nowrap")}>
                  <span className="num inline-block rounded-md bg-sky-wash px-2 text-[12px] leading-[22px] font-semibold text-sky-ink">{s.date}</span>
                </td>
                <td className={cx(td, "num text-right")}>{s.registrations}</td>
                <td className={cx(td, "num text-right", s.attendees === null && "text-faint")}>{s.attendees ?? "Not held yet"}</td>
                <td className={td}>
                  <Status tone={s.state === "Planned" ? "signal" : "verified"}>{s.state}</Status>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      </Section>

      <Section title="Directory" aside="Whom to approach, and what each opens up" className="mt-5">
        <Table min={820}>
          <thead>
            <tr>
              <th className={th}>Organisation</th>
              <th className={th}>Whom to approach</th>
              <th className={th}>Access it gives</th>
              <th className={th}>Status</th>
              <th className={th}>Owner</th>
            </tr>
          </thead>
          <tbody>
            {associations.map((a) => (
              <tr key={a.org}>
                <td className={cx(td, "font-medium")}>{a.org}</td>
                <td className={td}>{a.approach}</td>
                <td className={td}>{a.access}</td>
                <td className={td}>
                  <Status tone={statusTone[a.status]}>{a.status}</Status>
                </td>
                <td className={cx(td, "whitespace-nowrap")}>
                  <span className="flex items-center gap-2">
                    <Mono name={a.owner} size={24} round />
                    {a.owner}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      </Section>
    </>
  );
}
