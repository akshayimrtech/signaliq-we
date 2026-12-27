import { Lightbulb } from "lucide-react";
import { Button, IconTile, Meter, Mono, PageHeader, Section, Status, Table, Tag, card, cx, td, th, type Tone } from "@/components/ui";
import { content, enquiries, topicIdeas } from "@/lib/modules";

const stateTone: Record<string, Tone> = { "To qualify": "signal", Qualified: "verified", "Kept in nurture": "neutral" };

export default function Enquiries() {
  const peak = Math.max(...content.map((c) => c.reach));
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
                  <span className="flex items-center gap-2.5">
                    <Mono name={e.contact} size={32} round />
                    <span>
                      <span className="block font-medium">{e.contact}</span>
                      <span className="block text-muted">{e.company}</span>
                    </span>
                  </span>
                </td>
                <td className={td}>
                  <Tag>{e.source}</Tag>
                </td>
                <td className={cx(td, "max-w-sm align-middle text-[14px] leading-snug font-medium tracking-[-0.005em]")}>{e.asked}</td>
                <td className={cx(td, "num whitespace-nowrap")}>{e.date}</td>
                <td className={td}>
                  <Status tone={stateTone[e.state]}>{e.state}</Status>
                </td>
                <td className={cx(td, "text-right whitespace-nowrap")}>{e.state === "To qualify" && <Button variant="soft" href="/pipeline">Qualify</Button>}</td>
              </tr>
            ))}
          </tbody>
        </Table>
      </Section>

      <div className="mt-5 grid gap-5 lg:grid-cols-[minmax(0,1fr)_360px]">
        <Section title="Awareness videos" aside="3 a week is the target. Reach is awareness; enquiries are business.">
          <Table min={520}>
            <thead>
              <tr>
                <th className={th}>Topic</th>
                <th className={th}>Posted</th>
                <th className={cx(th, "w-44")}>Reach</th>
                <th className={cx(th, "text-right")}>Enquiries</th>
              </tr>
            </thead>
            <tbody>
              {content.map((c) => (
                <tr key={c.topic}>
                  <td className={cx(td, "font-medium")}>{c.topic}</td>
                  <td className={cx(td, "num whitespace-nowrap")}>{c.date}</td>
                  <td className={td}>
                    <span className="flex items-center gap-2.5">
                      <span className="num w-11 shrink-0 text-right">{c.reach.toLocaleString("en-IN")}</span>
                      <Meter value={c.reach} max={peak} tone="sky" />
                    </span>
                  </td>
                  <td className={cx(td, "text-right")}>{c.enquiries > 0 ? <Status tone="verified">{c.enquiries}</Status> : <span className="num text-faint">0</span>}</td>
                </tr>
              ))}
            </tbody>
          </Table>
          <p className="mt-3 text-[12px] text-faint">Figures are entered by hand or imported. SignalIQ does not post to any social platform.</p>
        </Section>

        <Section title="Topic ideas for next week" aside="From this week’s signals and questions">
          <ul className="grid gap-2.5">
            {topicIdeas.map((t) => (
              <li key={t.idea} className={cx(card, "flex gap-3")}>
                <IconTile icon={Lightbulb} tone="signal" size={32} />
                <div>
                  <div className="text-[14px] leading-snug font-semibold tracking-[-0.005em]">{t.idea}</div>
                  <div className="mt-1 text-[12.5px] text-muted">{t.evidence}</div>
                </div>
              </li>
            ))}
          </ul>
        </Section>
      </div>
    </>
  );
}
