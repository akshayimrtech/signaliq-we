import { Button, PageHeader, Progress, Section, Status, Table, cx, td, th, type Tone } from "@/components/ui";
import { associationTargets, associations, sessions } from "@/lib/modules";

const statusTone: Record<string, Tone> = {
  "Session agreed": "verified",
  Approached: "ink",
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

      <div className="mb-10 grid gap-x-12 sm:grid-cols-2 lg:max-w-3xl">
        {associationTargets.map((t) => (
          <Progress key={t.label} label={t.label} value={t.value} max={t.max} tone="signal" />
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
                  <div className="font-serif text-[17px] leading-snug">{s.topic}</div>
                  <div className="text-[12px] text-faint">Leads to: {s.service}</div>
                </td>
                <td className={td}>{s.host}</td>
                <td className={cx(td, "num whitespace-nowrap")}>{s.date}</td>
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

      <Section title="Directory" aside="Whom to approach, and what each opens up" className="mt-10">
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
                <td className={cx(td, "whitespace-nowrap")}>{a.owner}</td>
              </tr>
            ))}
          </tbody>
        </Table>
      </Section>
    </>
  );
}
