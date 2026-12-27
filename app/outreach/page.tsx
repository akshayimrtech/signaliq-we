import Link from "next/link";
import { ChevronRight, MailCheck, PhoneOff, Quote } from "lucide-react";
import { Tabs } from "@/components/Tabs";
import { Button, IconTile, Mono, Note, PageHeader, Panel, Ring, Status, Table, card, cardHover, cx, td, th } from "@/components/ui";
import { approvals, callRules, inSequence, mailbox, replies } from "@/lib/modules";

export default function Outreach() {
  const blocked = approvals.filter((a) => a.claims.split(" of ")[0] !== a.claims.split(" of ")[1]).length;

  return (
    <>
      <PageHeader
        title="Outreach"
        lead="Everything that is about to go out, is on its way, or has come back. Nothing is sent without an approval by a named person."
      />

      <div className="mb-5 flex flex-wrap items-center gap-x-6 gap-y-3 rounded-[18px] bg-wash p-4">
        <div className="flex items-center gap-3">
          <IconTile icon={MailCheck} tone="verified" size={40} />
          <div>
            <div className="text-[13.5px] font-semibold">{mailbox.address}</div>
            <div className="text-[12.5px] text-muted">{mailbox.checks.join(", ")} pass</div>
          </div>
        </div>
        <div className="flex items-center gap-3 sm:ml-auto">
          <Ring value={mailbox.sentToday} max={mailbox.limit} size={40} width={4.5} tone="sky" label={`${mailbox.sentToday} of ${mailbox.limit} sent today`}>
            <span className="num text-[11px] font-semibold">{mailbox.sentToday}</span>
          </Ring>
          <div>
            <div className="num text-[13px] font-semibold">
              {mailbox.sentToday} of {mailbox.limit}
            </div>
            <div className="text-[12.5px] text-muted">sent today</div>
          </div>
        </div>
        <div>
          <div className="num text-[13px] font-semibold">{mailbox.bounce}</div>
          <div className="text-[12.5px] text-muted">bounce rate</div>
        </div>
        <div>
          <div className="num text-[13px] font-semibold">{blocked}</div>
          <div className="text-[12.5px] text-muted">{blocked === 1 ? "draft blocked" : "drafts blocked"} by a claim</div>
        </div>
      </div>

      <Tabs
        label="Outreach queues"
        labels={[
          { label: "Waiting for approval", count: approvals.length },
          { label: "In sequence", count: inSequence.length },
          { label: "Replies", count: replies.length },
          { label: "AI calls" },
        ]}
      >
        <Panel>
          <ul className="grid gap-2.5">
            {approvals.map((a) => {
              const clean = a.claims.split(" of ")[0] === a.claims.split(" of ")[1];
              return (
                <li key={a.subject} className={cx(card, cardHover, "relative grid items-center gap-x-5 gap-y-2 md:grid-cols-[minmax(0,1.1fr)_minmax(0,1.5fr)_190px_auto]")}>
                  <div className="flex min-w-0 items-center gap-3">
                    <Mono name={a.contact.replace(/^Dr\. /, "")} size={38} round />
                    <div className="min-w-0">
                      <div className="truncate text-[13.5px] font-semibold">{a.contact}</div>
                      <div className="truncate text-[12.5px] text-muted">{a.company}</div>
                    </div>
                  </div>
                  <div className="min-w-0">
                    <Link href={a.href} className="block text-[14.5px] leading-snug font-medium tracking-[-0.005em] after:absolute after:inset-0 after:rounded-2xl">
                      {a.subject}
                    </Link>
                    <div className="mt-0.5 text-[12.5px] text-muted">
                      {a.service}, <span className="num">{a.words}</span> words
                    </div>
                  </div>
                  <div>
                    <Status tone={clean ? "verified" : "alert"}>{a.claims} claims supported</Status>
                    {!clean && <div className="mt-1 text-[12px] text-alert-ink">Blocks approval</div>}
                  </div>
                  <span className="inline-flex h-8 items-center gap-1 rounded-[9px] bg-brand-wash pr-2 pl-3 text-[12.5px] font-semibold text-brand-ink" aria-hidden>
                    Review
                    <ChevronRight size={14} strokeWidth={2.4} />
                  </span>
                </li>
              );
            })}
          </ul>
        </Panel>

        <Panel>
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
                    <span className="flex items-center gap-2.5">
                      <Mono name={s.contact.replace(/^Dr\. /, "")} size={32} round />
                      <span>
                        <span className="block font-medium">{s.contact}</span>
                        <span className="block text-muted">{s.company}</span>
                      </span>
                    </span>
                  </td>
                  <td className={cx(td, "num align-middle")}>{s.step}</td>
                  <td className={cx(td, "align-middle")}>{s.next}</td>
                  <td className={cx(td, "num align-middle whitespace-nowrap")}>{s.due}</td>
                  <td className={cx(td, "align-middle")}>
                    <Status tone={s.state === "On schedule" ? "verified" : s.state.startsWith("Waiting") ? "signal" : "neutral"}>{s.state}</Status>
                  </td>
                  <td className={cx(td, "text-right align-middle whitespace-nowrap")}>
                    <Button variant="link">Stop</Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>
        </Panel>

        <Panel>
          <ul className="grid gap-2.5">
            {replies.map((r) => (
              <li key={r.from} className={cx(card, "grid gap-x-5 gap-y-3 md:grid-cols-[220px_minmax(0,1fr)_auto] md:items-center")}>
                <div className="flex min-w-0 items-center gap-3">
                  <Mono name={r.from.replace(/^Dr\. /, "")} size={38} round />
                  <div className="min-w-0">
                    <div className="truncate text-[13.5px] font-semibold">{r.from}</div>
                    <div className="truncate text-[12.5px] text-muted">{r.company}</div>
                  </div>
                </div>
                <div>
                  <Status tone={r.tone}>{r.kind}</Status>
                  <p className="mt-1.5 flex gap-2 text-[14px] leading-snug">
                    <Quote size={14} className="mt-[3px] shrink-0 text-faint" aria-hidden />
                    {r.text}
                  </p>
                </div>
                <Button variant="soft" href={r.href}>
                  {r.action}
                </Button>
              </li>
            ))}
          </ul>
        </Panel>

        <Panel className="max-w-3xl">
          <div className="mb-4 flex items-start gap-3">
            <IconTile icon={PhoneOff} tone="signal" size={40} />
            <div>
              <div className="text-[14px] font-semibold">AI calls are off in every country</div>
              <p className="mt-0.5 text-[13px] leading-relaxed text-muted">
                A country is switched on only after an admin records the legal basis, the registry to check, the permitted hours and the disclosure text.
              </p>
            </div>
          </div>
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
                  <td className={cx(td, "align-middle font-medium")}>{c.country}</td>
                  <td className={cx(td, "align-middle")}>
                    <Status>{c.state}</Status>
                  </td>
                  <td className={cx(td, "align-middle text-muted")}>{c.basis}</td>
                </tr>
              ))}
            </tbody>
          </Table>
          <div className="mt-4">
            <Note>Every call opens by saying it is an AI assistant calling for a named person, and offers to stop. That cannot be switched off.</Note>
          </div>
        </Panel>
      </Tabs>
    </>
  );
}
