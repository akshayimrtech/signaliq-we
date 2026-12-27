"use client";

import { useMemo, useState } from "react";
import { Button, Note, Section, Status, Table, cx, field, td, th } from "@/components/ui";
import { claims, draft, sequence, type SignalDetail } from "@/lib/data";

const words = (text: string) => text.trim().split(/\s+/).filter(Boolean).length;

export function DraftWorkspace({ detail }: { detail: SignalDetail }) {
  const { projects, primaryService, secondaryServices } = detail;
  const compose = (sentence: string) => `${draft.opening}\n\n${sentence} ${draft.ask}\n\n${draft.signoff}`;

  const [subject, setSubject] = useState(draft.subject);
  const [used, setUsed] = useState(0);
  const [body, setBody] = useState(compose(projects[0].sentence));
  const [channels, setChannels] = useState<string[]>(sequence.map(() => "Email"));
  const [state, setState] = useState<"editing" | "approved" | "discarded">("editing");

  const bodyWords = useMemo(() => words(body), [body]);
  const subjectWords = words(subject);
  const tooLong = bodyWords > 150 || subjectWords >= 8;
  const locked = state !== "editing";

  function pickProject(i: number) {
    const current = projects[used].sentence;
    setBody((b) => (b.includes(current) ? b.replace(current, projects[i].sentence) : compose(projects[i].sentence)));
    setUsed(i);
  }

  return (
    <div className="grid gap-x-12 gap-y-10 lg:grid-cols-[minmax(0,1fr)_320px]">
      <div className="grid min-w-0 content-start gap-10">
        <Section title="First email" aside={`From ${draft.from}, ${draft.fromEmail}`}>
          {state === "approved" && (
            <div className="mt-2">
              <Note tone="verified">
                Approved by {draft.from}. It will go from your mailbox inside working hours in the recipient&apos;s time zone.
              </Note>
            </div>
          )}
          {state === "discarded" && (
            <div className="mt-2">
              <Note>Draft discarded. The signal goes back to the list with your reason.</Note>
            </div>
          )}

          <div className="mt-2 border border-rule-strong">
            <div className="grid grid-cols-[64px_1fr] items-center gap-x-3 border-b border-rule px-4 py-2 text-[13px]">
              <span className="text-muted">To</span>
              <span className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <span className="font-medium">{draft.to}</span>
                <span className="text-muted">{draft.toEmail}</span>
                <Status tone="verified">Valid</Status>
              </span>
            </div>
            <div className="grid grid-cols-[64px_1fr_auto] items-center gap-x-3 border-b border-rule px-4 py-1.5 text-[13px]">
              <label htmlFor="subject" className="text-muted">
                Subject
              </label>
              <input
                id="subject"
                value={subject}
                disabled={locked}
                onChange={(e) => setSubject(e.target.value)}
                className="h-8 min-w-0 bg-transparent text-[14px] font-semibold outline-none"
              />
              <span className={cx("num text-[12px] whitespace-nowrap", subjectWords >= 8 ? "text-alert" : "text-faint")}>{subjectWords} of 7 words</span>
            </div>
            <label htmlFor="body" className="sr-only">
              Email body
            </label>
            <textarea
              id="body"
              value={body}
              disabled={locked}
              onChange={(e) => setBody(e.target.value)}
              rows={17}
              className="block w-full resize-y bg-transparent px-4 py-3 text-[14.5px] leading-[1.65] outline-none"
            />
          </div>

          <div className="mt-3 flex flex-wrap items-center gap-2">
            <Button variant="primary" onClick={() => setState("approved")} disabled={locked || tooLong}>
              Approve and send
            </Button>
            <Button onClick={() => setState("discarded")} disabled={locked}>
              Discard
            </Button>
            <span className={cx("num ml-auto text-[12px]", bodyWords > 150 ? "text-alert" : "text-faint")}>{bodyWords} of 150 words</span>
          </div>
        </Section>

        <Section title="Follow-ups" aside="Approved together with the first email">
          <Table min={520}>
            <thead>
              <tr>
                <th className={th}>Day</th>
                <th className={th}>What it adds</th>
                <th className={th}>Channel</th>
              </tr>
            </thead>
            <tbody>
              {sequence.map((s, i) => (
                <tr key={s.day}>
                  <td className={cx(td, "num w-14 font-semibold")}>{s.day}</td>
                  <td className={td}>{s.brief}</td>
                  <td className={cx(td, "w-48")}>
                    <select
                      aria-label={`Channel for day ${s.day}`}
                      value={channels[i]}
                      disabled={locked}
                      onChange={(e) => setChannels((c) => c.map((v, j) => (j === i ? e.target.value : v)))}
                      className={cx(field, "h-7 w-full")}
                    >
                      <option>Email</option>
                      <option disabled>AI call (off for India)</option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>
          <p className="mt-3 text-[12px] text-faint">
            The sequence stops on a reply, a bounce or an opt-out. AI calls stay off for a country until an admin records the legal basis.
          </p>
        </Section>
      </div>

      <aside className="grid min-w-0 content-start gap-9">
        <Section title="Project reference" aside="Project Database">
          <ul>
            {projects.map((p, i) => (
              <li key={p.id} className={cx("border-b border-rule py-3 last:border-0", i === used && "-mx-3 border-l-[3px] border-l-signal bg-signal-wash/60 px-3")}>
                <div className="flex items-start justify-between gap-3">
                  <div className="text-[13px] leading-snug font-medium">{p.title}</div>
                  <span className="num text-[13px] font-semibold" title="Similarity">
                    {p.similarity.toFixed(2)}
                  </span>
                </div>
                <div className="mt-0.5 text-[12px] text-muted">
                  {p.client} <span className="num text-faint">{p.id}</span>
                </div>
                <div className="text-[12px] text-muted">In the email as: {p.emailLabel}</div>
                <div className="mt-1.5 text-[13px]">
                  {i === used ? (
                    <span className="font-semibold text-signal-ink">In the email</span>
                  ) : (
                    <Button variant="link" onClick={() => pickProject(i)} disabled={locked}>
                      Use this
                    </Button>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </Section>

        <Section title="Service" aside="Company Profile">
          <div className="pt-1 font-serif text-[18px] leading-snug">
            {primaryService.name} <span className="num font-sans text-[12px] text-faint">{primaryService.id}</span>
          </div>
          <p className="mt-0.5 text-[13px] text-muted">{primaryService.angle}</p>
          <label htmlFor="switch-service" className="mt-3 mb-1 block text-[12px] text-muted">
            Switch to a secondary service
          </label>
          <select id="switch-service" disabled={locked} defaultValue="" className={cx(field, "w-full")}>
            <option value="">Keep {primaryService.name}</option>
            {secondaryServices.map((s) => (
              <option key={s.id}>{s.name}</option>
            ))}
          </select>
        </Section>

        <Section title="Claim check" aside={`${claims.length} of ${claims.length} supported`}>
          <ol>
            {claims.map((c) => (
              <li key={c.statement} className="flex gap-2.5 border-b border-rule py-2.5">
                <span className="mt-[6px] h-[7px] w-[7px] shrink-0 bg-verified" aria-hidden />
                <span>
                  <span className="block text-[13px] leading-snug">{c.statement}</span>
                  <span className="block text-[12px] text-faint">
                    {c.record}: {c.detail}
                  </span>
                </span>
              </li>
            ))}
          </ol>
          <p className="mt-2.5 text-[12px] text-faint">A statement with no record behind it blocks approval until it is removed or tied to a record.</p>
        </Section>
      </aside>
    </div>
  );
}
