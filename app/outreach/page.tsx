import Link from "next/link";
import { Tabs } from "@/components/Tabs";
import { Button, Note, PageHeader, Status, Table, cx, td, th } from "@/components/ui";
import { approvals, inSequence, mailbox, replies } from "@/lib/modules";
import { callRules } from "@/lib/modules";

export default function Outreach() {
  return (
    <>
      <PageHeader
        title="Outreach"
        lead="Everything that is about to go out, is on its way, or has come back. Nothing is sent without an approval by a named person."
      />

      <p className="mb-8 flex flex-wrap items-center gap-x-5 gap-y-1 border-y border-rule-strong py-2 text-[13px]">
        <span className="font-semibold">{mailbox.address}</span>
        <Status tone="verified">{mailbox.checks.join(", ")} pass</Status>
        <span className="text-muted">
          Bounce rate <span className="num text-ink">{mailbox.bounce}</span>
        </span>
        <span className="text-muted">
          Sent today{" "}
          <span className="num text-ink">
            {mailbox.sentToday} of {mailbox.limit}
          </span>
        </span>
      </p>

      <Tabs
        label="Outreach queues"
        labels={[
          { label: "Waiting for approval", count: approvals.length },
          { label: "In sequence", count: inSequence.length },
          { label: "Replies", count: replies.length },
          { label: "AI calls" },
        ]}
      >
        <Table min={860}>
          <thead>
            <tr>
              <th className={th}>To</th>
              <th className={th}>Subject</th>
              <th className={th}>Service pitched</th>
              <th className={th}>Claim check</th>
              <th className={cx(th, "text-right")}>Words</th>
              <th className={th}></th>
            </tr>
          </thead>
          <tbody>
            {approvals.map((a) => {
              const clean = a.claims.split(" of ")[0] === a.claims.split(" of ")[1];
              return (
                <tr key={a.subject}>
                  <td className={td}>
                    <div className="font-medium">{a.contact}</div>
                    <div className="text-muted">{a.company}</div>
                  </td>
                  <td className={cx(td, "font-serif text-[16px] leading-snug")}>{a.subject}</td>
                  <td className={td}>{a.service}</td>
                  <td className={td}>
                    <Status tone={clean ? "verified" : "alert"}>{a.claims} supported</Status>
                    {!clean && <div className="text-[12px] text-alert">Blocks approval</div>}
                  </td>
                  <td className={cx(td, "num text-right")}>{a.words}</td>
                  <td className={cx(td, "text-right whitespace-nowrap")}>
                    <Link href={a.href} className="font-semibold underline decoration-signal decoration-2 underline-offset-[5px] hover:decoration-ink">
                      Review
                    </Link>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </Table>

        <Table min={720}>
          <thead>
            <tr>
              <th className={th}>Contact</th>
              <th className={th}>Step</th>
              <th className={th}>Next</th>
              <th className={th}>Due</th>
              <th className={th}>State</th>
              <th className={th}></th>
            </tr>
          </thead>
          <tbody>
            {inSequence.map((s) => (
              <tr key={s.contact}>
                <td className={td}>
                  <div className="font-medium">{s.contact}</div>
                  <div className="text-muted">{s.company}</div>
                </td>
                <td className={cx(td, "num")}>{s.step}</td>
                <td className={td}>{s.next}</td>
                <td className={cx(td, "num whitespace-nowrap")}>{s.due}</td>
                <td className={td}>
                  <Status tone={s.state === "On schedule" ? "verified" : s.state.startsWith("Waiting") ? "signal" : "neutral"}>{s.state}</Status>
                </td>
                <td className={cx(td, "text-right whitespace-nowrap")}>
                  <Button variant="link">Stop</Button>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>

        <ul>
          {replies.map((r) => (
            <li key={r.from} className="grid gap-x-8 gap-y-2 border-b border-rule py-4 first:pt-0 md:grid-cols-[200px_minmax(0,1fr)_auto] md:items-baseline">
              <div>
                <div className="text-[13px] font-medium">{r.from}</div>
                <div className="text-[13px] text-muted">{r.company}</div>
              </div>
              <div>
                <Status tone={r.tone}>{r.kind}</Status>
                <p className="mt-1 font-serif text-[17px] leading-snug">{r.text}</p>
              </div>
              <Link href={r.href} className="text-[13px] font-semibold underline decoration-rule-strong underline-offset-4 hover:decoration-ink">
                {r.action}
              </Link>
            </li>
          ))}
        </ul>

        <div className="max-w-2xl">
          <Note tone="signal">
            AI calls are off in every country. A country is switched on only after an admin records the legal basis, the registry to check, the permitted hours and the disclosure text.
          </Note>
          <Table min={420}>
            <thead>
              <tr>
                <th className={th}>Country</th>
                <th className={th}>Calling</th>
                <th className={th}>Why</th>
              </tr>
            </thead>
            <tbody>
              {callRules.map((c) => (
                <tr key={c.country}>
                  <td className={cx(td, "font-medium")}>{c.country}</td>
                  <td className={td}>
                    <Status>{c.state}</Status>
                  </td>
                  <td className={cx(td, "text-muted")}>{c.basis}</td>
                </tr>
              ))}
            </tbody>
          </Table>
          <p className="mt-3 text-[12px] text-faint">Every call opens by saying it is an AI assistant calling for a named person, and offers to stop. That cannot be switched off.</p>
        </div>
      </Tabs>
    </>
  );
}
