import { notFound } from "next/navigation";
import { Check, FileCheck2, Link2, MailCheck, PenLine, Repeat, ShieldCheck, Sparkles, Timer, type LucideIcon } from "lucide-react";
import { Button, IconTile, Note, PageHeader, Section, Status, Table, card, cx, field, td, th } from "@/components/ui";
import { lakh, rupees } from "@/lib/data";
import { proposalSections, proposals, studio } from "@/lib/modules";

export function generateStaticParams() {
  return proposals.map((p) => ({ id: p.id }));
}

const steps = ["Requirement brief", "Document", "Fee", "Approval", "Share and track"];

/* The payment schedule, drawn as one bar. */
const scheduleColour = ["#6a4df4", "#2f80ff", "#17a9c9", "#12a676"];

const after: { icon: LucideIcon; title: string; text: string }[] = [
  { icon: ShieldCheck, title: "Claim check", text: "Runs on the whole document before approval." },
  { icon: PenLine, title: "Signature", text: "Akshay Patil’s signature goes on the cover letter and signature block only on approval. Every use is logged." },
  { icon: MailCheck, title: "Sending", text: "From your mailbox, with the PDF and a secure share link." },
  { icon: Link2, title: "Tracking", text: "Opens, time on each section and downloads, shown to you. The share page says that views are recorded." },
  { icon: Repeat, title: "Follow-up", text: "Its own sequence: day 2, 5, 10, 20 and before validity ends." },
  { icon: Timer, title: "Validity", text: "30 days from sending." },
];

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
      <p className="-mt-3 mb-6">
        <span className="num rounded-md bg-wash px-2 py-1 text-[12px] text-muted">{s.ref}</span>
      </p>

      <ol className="mb-7 flex overflow-x-auto rounded-[16px] bg-wash p-1.5" aria-label="Steps for this proposal">
        {steps.map((label, i) => (
          <li
            key={label}
            aria-current={i === current ? "step" : undefined}
            className={cx("flex shrink-0 grow items-center gap-2 rounded-[11px] px-3 py-2 text-[13px] whitespace-nowrap", i === current && "bg-paper font-semibold shadow-card")}
          >
            <span
              aria-hidden
              className={cx(
                "num grid h-5 w-5 shrink-0 place-items-center rounded-full text-[10.5px] font-semibold",
                i < current ? "bg-verified text-white" : i === current ? "brand-grad text-white" : "bg-rule text-muted",
              )}
            >
              {i < current ? <Check size={12} strokeWidth={3} /> : i + 1}
            </span>
            <span className={cx(i > current && "text-faint")}>{label}</span>
          </li>
        ))}
      </ol>

      <div className="grid gap-5">
        <Section title="Requirement brief" aside="Confirmed by Akshay Patil, 24 Dec">
          <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_320px]">
            <dl className={card}>
              {s.brief.map((b) => (
                <div key={b.label} className="grid gap-x-4 gap-y-0.5 border-t border-rule py-2.5 first:border-0 first:pt-0 last:pb-0 sm:grid-cols-[170px_1fr]">
                  <dt className="text-[12.5px] text-muted">{b.label}</dt>
                  <dd className="text-[13px]">
                    {b.value ?? <span className="text-faint">Not stated</span>}
                    {b.value && <span className="block text-[12px] text-faint">{b.from}</span>}
                  </dd>
                </div>
              ))}
            </dl>
            <div>
              <h3 className="pb-2 text-[12.5px] font-medium text-muted">Left open, and carried into the assumptions</h3>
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
          <div className="grid gap-5 lg:grid-cols-[300px_minmax(0,1fr)]">
            <ol className="grid content-start gap-0.5">
              {proposalSections.map((name, i) => {
                const state = s.sectionState[i];
                const active = i + 1 === s.preview.n;
                return (
                  <li
                    key={name}
                    className={cx("flex items-center justify-between gap-3 rounded-[10px] px-2.5 py-1.5 text-[13px]", active && "bg-paper font-semibold shadow-card ring-1 ring-brand/30")}
                  >
                    <span className="flex items-center gap-2.5">
                      <span
                        className={cx(
                          "num grid h-5 w-5 shrink-0 place-items-center rounded-md text-[10.5px] font-semibold",
                          active ? "brand-grad text-white" : state === "Drafted" ? "bg-verified-wash text-verified-ink" : "bg-signal-wash text-signal-ink",
                        )}
                      >
                        {i + 1}
                      </span>
                      {name}
                    </span>
                    {state !== "Drafted" && <span className="rounded-full bg-signal-wash px-2 text-[11px] leading-[20px] font-medium whitespace-nowrap text-signal-ink">{state}</span>}
                  </li>
                );
              })}
            </ol>

            <div className="min-w-0">
              <article className="rounded-2xl bg-paper px-6 py-7 shadow-card sm:px-10 sm:py-9">
                <div className="flex items-center gap-2 text-[12px] font-medium text-brand-ink">
                  <FileCheck2 size={14} aria-hidden />
                  Section {s.preview.n} of {proposalSections.length}
                </div>
                <h3 className="mt-2 font-display text-[25px] leading-tight font-semibold tracking-[-0.012em]">{proposalSections[s.preview.n - 1]}</h3>
                <div className="mt-4 max-w-[64ch] space-y-3.5 text-[15px] leading-[1.7] text-ink/90">
                  {s.preview.paragraphs.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
              </article>
              <div className="mt-3 flex flex-wrap items-center gap-3">
                <label htmlFor="instruct" className="sr-only">
                  Instruction for this section
                </label>
                <span className="relative min-w-0 flex-1 basis-64">
                  <Sparkles size={15} className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-brand" aria-hidden />
                  <input id="instruct" placeholder="Tell Claude what to change in this section" className={cx(field, "!h-10 w-full !rounded-[12px] !pl-9 placeholder:text-faint")} />
                </span>
                <Button>Rewrite this section</Button>
              </div>
              <h4 className="mt-6 mb-2 text-[12.5px] font-medium text-muted">This section was written from</h4>
              <ul className="grid gap-2.5">
                {s.preview.evidence.map((e) => (
                  <li key={e.text} className="flex gap-2.5 text-[13px]">
                    <span className="mt-[1px] grid h-[18px] w-[18px] shrink-0 place-items-center rounded-full bg-verified text-white" aria-hidden>
                      <Check size={11} strokeWidth={3.2} />
                    </span>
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
          <div className="grid gap-5 lg:grid-cols-[300px_minmax(0,1fr)]">
            <div className={cx(card, "content-start !p-5")}>
              <div className="text-[12.5px] text-muted">Suggested</div>
              <div className="num mt-1 font-display text-[40px] leading-none font-semibold tracking-[-0.012em]">{lakh(s.fee.suggested)}</div>
              <div className="mt-2 text-[13px] text-muted">Rate card band: {s.fee.band}</div>
              <label htmlFor="fee" className="mt-5 mb-1.5 block text-[12.5px] font-medium">
                Final fee, in ₹ lakh
              </label>
              <div className="flex gap-2">
                <input id="fee" inputMode="decimal" placeholder="Enter the fee" className={cx(field, "w-36 placeholder:text-faint")} />
                <Button variant="primary">Set the fee</Button>
              </div>
            </div>
            <div className="min-w-0">
              <h3 className="pb-2 text-[12.5px] font-medium text-muted">What the suggestion rests on</h3>
              <ul className="grid gap-2">
                {s.fee.basis.map((b) => (
                  <li key={b} className="flex gap-2.5 text-[13px]">
                    <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-brand" aria-hidden />
                    {b}
                  </li>
                ))}
              </ul>
              <div className="mt-5 mb-3 flex h-3 gap-[3px]" aria-hidden>
                {s.fee.schedule.map((p, i) => (
                  <span key={p.step} className="bar-grow rounded-full" style={{ flexGrow: p.pct, background: scheduleColour[i % 4], animationDelay: `${i * 60}ms` }} />
                ))}
              </div>
              <Table min={360}>
                <thead>
                  <tr>
                    <th className={th}>Payment schedule</th>
                    <th className={cx(th, "text-right")}>Share</th>
                    <th className={cx(th, "text-right")}>At the suggested fee</th>
                  </tr>
                </thead>
                <tbody>
                  {s.fee.schedule.map((p, i) => (
                    <tr key={p.step}>
                      <td className={td}>
                        <span className="flex items-center gap-2">
                          <span className="h-2 w-2 shrink-0 rounded-full" style={{ background: scheduleColour[i % 4] }} aria-hidden />
                          {p.step}
                        </span>
                      </td>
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
          <div className="grid gap-2.5 text-[13px] sm:grid-cols-2 lg:grid-cols-3">
            {after.map((a) => (
              <div key={a.title} className={cx(card, "flex gap-3")}>
                <IconTile icon={a.icon} tone="neutral" size={32} />
                <div>
                  <div className="font-semibold">{a.title}</div>
                  <div className="mt-0.5 leading-snug text-muted">{a.text}</div>
                </div>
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
