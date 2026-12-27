import { notFound } from "next/navigation";
import { Button, Note, PageHeader, Section, Status, Table, cx, field, td, th } from "@/components/ui";
import { lakh, rupees } from "@/lib/data";
import { proposalSections, proposals, studio } from "@/lib/modules";

export function generateStaticParams() {
  return proposals.map((p) => ({ id: p.id }));
}

const steps = ["Requirement brief", "Document", "Fee", "Approval", "Share and track"];

export default async function ProposalStudio(props: PageProps<"/proposals/[id]">) {
  const { id } = await props.params;
  const row = proposals.find((p) => p.id === id);
  if (!row) notFound();

  if (id !== studio.id) {
    return (
      <>
        <PageHeader crumb={{ label: "Proposals", href: "/proposals" }} kicker={row.client} title={row.kind} />
        <Note>This sample holds one full proposal. Open the township promoter proposal to see Proposal Studio.</Note>
      </>
    );
  }

  const s = studio;
  const current = 2;
  return (
    <>
      <PageHeader
        crumb={{ label: "Proposals", href: "/proposals" }}
        kicker={s.client}
        title={s.title}
        actions={
          <>
            <Button>Preview the PDF</Button>
            <Button variant="primary" disabled>
              Approve and send
            </Button>
          </>
        }
      />
      <p className="num -mt-4 mb-6 text-[13px] text-faint">{s.ref}</p>

      <ol className="mb-9 flex overflow-x-auto border-y border-rule-strong" aria-label="Steps for this proposal">
        {steps.map((label, i) => (
          <li
            key={label}
            aria-current={i === current ? "step" : undefined}
            className={cx("flex shrink-0 grow items-center gap-2 px-3 py-2 text-[13px] whitespace-nowrap", i === current && "bg-signal-wash")}
          >
            <span className={cx("h-[7px] w-[7px] shrink-0", i < current ? "bg-verified" : i === current ? "bg-signal" : "border border-rule-strong")} aria-hidden />
            <span className={cx(i === current ? "font-semibold" : i > current && "text-faint")}>{label}</span>
          </li>
        ))}
      </ol>

      <div className="grid gap-y-10">
        <Section title="Requirement brief" aside="Confirmed by Akshay Patil, 24 Dec">
          <div className="grid gap-x-12 gap-y-6 lg:grid-cols-[minmax(0,1fr)_300px]">
            <dl>
              {s.brief.map((b) => (
                <div key={b.label} className="grid gap-x-4 gap-y-0.5 border-b border-rule py-2.5 last:border-0 sm:grid-cols-[170px_1fr]">
                  <dt className="text-[13px] text-muted">{b.label}</dt>
                  <dd className="text-[13px]">
                    {b.value ?? <span className="text-faint">Not stated</span>}
                    {b.value && <span className="block text-[12px] text-faint">{b.from}</span>}
                  </dd>
                </div>
              ))}
            </dl>
            <div>
              <h3 className="py-2 text-[12px] text-muted">Left open, and carried into the assumptions</h3>
              <ul className="space-y-1.5">
                {s.openQuestions.map((q) => (
                  <li key={q}>
                    <Note tone="signal">{q}</Note>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Section>

        <Section title="Document" aside="IMR standard proposal, 15 sections, drafted with Claude">
          <div className="grid gap-x-12 gap-y-6 lg:grid-cols-[300px_minmax(0,1fr)]">
            <ol>
              {proposalSections.map((name, i) => {
                const state = s.sectionState[i];
                const active = i + 1 === s.preview.n;
                return (
                  <li
                    key={name}
                    className={cx("flex items-baseline justify-between gap-3 border-b border-rule py-1.5 text-[13px]", active && "-mx-3 border-l-[3px] border-l-signal bg-signal-wash/60 px-3 font-semibold")}
                  >
                    <span>
                      <span className="num mr-2 inline-block w-4 font-normal text-faint">{i + 1}</span>
                      {name}
                    </span>
                    {state !== "Drafted" && <span className="text-[12px] font-normal whitespace-nowrap text-signal-ink">{state}</span>}
                  </li>
                );
              })}
            </ol>

            <div>
              <article className="border border-rule-strong px-6 py-6 sm:px-9">
                <h3 className="font-serif text-[24px] leading-tight font-medium">
                  <span className="num mr-3 text-faint">{s.preview.n}</span>
                  {proposalSections[s.preview.n - 1]}
                </h3>
                <div className="mt-4 max-w-[62ch] space-y-3 font-serif text-[17px] leading-[1.6]">
                  {s.preview.paragraphs.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
              </article>
              <div className="mt-3 flex flex-wrap items-center gap-3">
                <label htmlFor="instruct" className="sr-only">
                  Instruction for this section
                </label>
                <input id="instruct" placeholder="Tell Claude what to change in this section" className={cx(field, "min-w-0 flex-1 basis-64 placeholder:text-faint")} />
                <Button>Rewrite this section</Button>
              </div>
              <h4 className="mt-5 border-t border-rule-strong pt-2 text-[12px] text-muted">This section was written from</h4>
              <ul>
                {s.preview.evidence.map((e) => (
                  <li key={e.text} className="flex gap-2.5 border-b border-rule py-2 text-[13px] last:border-0">
                    <span className="mt-[6px] h-[7px] w-[7px] shrink-0 bg-verified" aria-hidden />
                    <span>
                      {e.text}
                      <span className="block text-[12px] text-faint">{e.record}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Section>

        <Section title="Fee" aside="A suggestion is shown to you only. You set the final fee.">
          <div className="grid gap-x-12 gap-y-6 lg:grid-cols-[300px_minmax(0,1fr)]">
            <div>
              <div className="text-[12px] text-muted">Suggested</div>
              <div className="num font-serif text-[40px] leading-tight font-medium">{lakh(s.fee.suggested)}</div>
              <div className="text-[13px] text-muted">Rate card band: {s.fee.band}</div>
              <label htmlFor="fee" className="mt-4 mb-1 block text-[12px] text-muted">
                Final fee, in ₹ lakh
              </label>
              <div className="flex gap-2">
                <input id="fee" inputMode="decimal" placeholder="Enter the fee" className={cx(field, "w-36 placeholder:text-faint")} />
                <Button variant="primary">Set the fee</Button>
              </div>
            </div>
            <div>
              <h3 className="pb-1 text-[12px] text-muted">What the suggestion rests on</h3>
              <ul>
                {s.fee.basis.map((b) => (
                  <li key={b} className="border-b border-rule py-2 text-[13px]">
                    {b}
                  </li>
                ))}
              </ul>
              <Table min={360}>
                <thead>
                  <tr>
                    <th className={th}>Payment schedule</th>
                    <th className={cx(th, "text-right")}>Share</th>
                    <th className={cx(th, "text-right")}>At the suggested fee</th>
                  </tr>
                </thead>
                <tbody>
                  {s.fee.schedule.map((p) => (
                    <tr key={p.step}>
                      <td className={td}>{p.step}</td>
                      <td className={cx(td, "num text-right")}>{p.pct}%</td>
                      <td className={cx(td, "num text-right")}>{rupees((s.fee.suggested * p.pct) / 100)}</td>
                    </tr>
                  ))}
                </tbody>
              </Table>
              <p className="mt-3 text-[12px] text-faint">The client sees one total fee, GST where it applies, and the scope lines the fee includes. Never the cost basis or unit rates.</p>
            </div>
          </div>
        </Section>

        <Section title="Approval and sharing" aside="Opens once the fee is set">
          <div className="grid gap-x-12 gap-y-2 text-[13px] sm:grid-cols-2">
            {[
              ["Claim check", "Runs on the whole document before approval."],
              ["Signature", "Akshay Patil’s signature goes on the cover letter and signature block only on approval. Every use is logged."],
              ["Sending", "From your mailbox, with the PDF and a secure share link."],
              ["Tracking", "Opens, time on each section and downloads, shown to you. The share page says that views are recorded."],
              ["Follow-up", "Its own sequence: day 2, 5, 10, 20 and before validity ends."],
              ["Validity", "30 days from sending."],
            ].map(([k, v]) => (
              <div key={k} className="border-b border-rule py-2.5">
                <div className="font-medium">{k}</div>
                <div className="text-muted">{v}</div>
              </div>
            ))}
          </div>
          <div className="mt-4">
            <Status tone="signal">Waiting for the fee</Status>
          </div>
        </Section>
      </div>
    </>
  );
}
