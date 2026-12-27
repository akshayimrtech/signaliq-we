import { Button, PageHeader, Section, Status, Table, Tag, cx, td, th, type Tone } from "@/components/ui";
import { content, enquiries, topicIdeas } from "@/lib/modules";

const stateTone: Record<string, Tone> = { "To qualify": "signal", Qualified: "verified", "Kept in nurture": "neutral" };

export default function Enquiries() {
  return (
    <>
      <PageHeader
        title="Enquiries"
        lead="One inbox for everyone who comes to IMR: from Instagram, a session, a partner, a referral or the website. Each goes through the same qualification before any proposal work."
        actions={<Button variant="primary">Log an enquiry</Button>}
      />

      <Section title="Inbox" aside={`${enquiries.filter((e) => e.state === "To qualify").length} to qualify`}>
        <Table min={820}>
          <thead>
            <tr>
              <th className={th}>From</th>
              <th className={th}>Came through</th>
              <th className={th}>Asked about</th>
              <th className={th}>Date</th>
              <th className={th}>State</th>
              <th className={th}></th>
            </tr>
          </thead>
          <tbody>
            {enquiries.map((e) => (
              <tr key={e.contact}>
                <td className={td}>
                  <div className="font-medium">{e.contact}</div>
                  <div className="text-muted">{e.company}</div>
                </td>
                <td className={td}>
                  <Tag>{e.source}</Tag>
                </td>
                <td className={cx(td, "max-w-sm font-serif text-[16px] leading-snug")}>{e.asked}</td>
                <td className={cx(td, "num whitespace-nowrap")}>{e.date}</td>
                <td className={td}>
                  <Status tone={stateTone[e.state]}>{e.state}</Status>
                </td>
                <td className={cx(td, "text-right whitespace-nowrap")}>{e.state === "To qualify" && <Button variant="link" href="/pipeline">Qualify</Button>}</td>
              </tr>
            ))}
          </tbody>
        </Table>
      </Section>

      <div className="mt-10 grid gap-x-12 gap-y-10 lg:grid-cols-[minmax(0,1fr)_340px]">
        <Section title="Awareness videos" aside="3 a week is the target. Reach is awareness; enquiries are business.">
          <Table min={520}>
            <thead>
              <tr>
                <th className={th}>Topic</th>
                <th className={th}>Posted</th>
                <th className={cx(th, "text-right")}>Reach</th>
                <th className={cx(th, "text-right")}>Enquiries</th>
              </tr>
            </thead>
            <tbody>
              {content.map((c) => (
                <tr key={c.topic}>
                  <td className={cx(td, "font-medium")}>{c.topic}</td>
                  <td className={cx(td, "num whitespace-nowrap")}>{c.date}</td>
                  <td className={cx(td, "num text-right")}>{c.reach.toLocaleString("en-IN")}</td>
                  <td className={cx(td, "num text-right font-semibold")}>{c.enquiries}</td>
                </tr>
              ))}
            </tbody>
          </Table>
          <p className="mt-3 text-[12px] text-faint">Figures are entered by hand or imported. SignalIQ does not post to any social platform.</p>
        </Section>

        <Section title="Topic ideas for next week" aside="From this week’s signals and questions">
          <ul>
            {topicIdeas.map((t) => (
              <li key={t.idea} className="border-b border-rule py-3 last:border-0">
                <div className="font-serif text-[17px] leading-snug">{t.idea}</div>
                <div className="mt-0.5 text-[12px] text-faint">{t.evidence}</div>
              </li>
            ))}
          </ul>
        </Section>
      </div>
    </>
  );
}
