import { notFound } from "next/navigation";
import { Check, Sparkles } from "lucide-react";
import { TypeChip } from "@/components/SignalType";
import { StepRail } from "@/components/StepRail";
import { Button, Cite, Confidence, IconTile, KV, Mono, Note, PageHeader, Ring, Section, Sources, Status, Table, card, cx, field, fitTone, td, th, type Tone } from "@/components/ui";
import { details, fullDate, getSignal, shortDate, signals, type Contact } from "@/lib/data";

export function generateStaticParams() {
  return signals.map((s) => ({ id: s.id }));
}

const contactTone: Record<Contact["status"], Tone> = { Valid: "verified", Risky: "signal", "Not found": "neutral" };

export default async function SignalPage(props: PageProps<"/signals/[id]">) {
  const { id } = await props.params;
  const signal = getSignal(id);
  if (!signal) notFound();
  const d = details[id];
  const refs = d
    ? d.refs
    : signal.sources.map((s, i) => ({ n: i + 1, title: s.title, where: s.site, date: fullDate(s.published) }));

  return (
    <>
      <PageHeader
        crumb={{ label: "Signals", href: "/signals" }}
        kicker={
          <span className="flex items-center gap-2.5">
            <Mono name={signal.company} size={30} />
            <span className="text-[14px] font-semibold text-ink">{signal.company}</span>
            <span>{signal.industry}</span>
          </span>
        }
        title={signal.headline}
        actions={
          d ? (
            <Button variant="primary" href={`/signals/${id}/draft`}>
              Open the draft
            </Button>
          ) : (
            <Button variant="primary">Run compatibility</Button>
          )
        }
      />

      <div className="-mt-3 mb-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px]">
        <TypeChip type={signal.type} />
        <span>
          <span className="text-muted">Event</span> <span className="num font-semibold">{fullDate(signal.eventDate)}</span>
        </span>
        <Confidence level={signal.confidence} />
        <span className="text-muted">
          {signal.city}, {signal.country}
        </span>
        <span className="num text-faint">{signal.ref}</span>
      </div>

      <StepRail stage={signal.stage} />

      <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_320px]">
        <div className="grid min-w-0 content-start gap-5">
          {!d && (
            <Section title="Compatibility">
              <div className={cx(card, "flex flex-wrap items-center gap-4 !p-5")}>
                <IconTile icon={Sparkles} tone="brand" size={44} />
                <div className="min-w-0 flex-1">
                  <p className="text-[15px] font-semibold">This signal has not been assessed yet</p>
                  <p className="mt-0.5 max-w-xl text-[13px] leading-relaxed text-muted">
                    Running compatibility matches one service from the Company Profile and three completed projects, and records why. Nothing is sent.
                  </p>
                </div>
                <Button variant="primary">Run compatibility</Button>
              </div>
            </Section>
          )}

          {d && (
            <>
              <Section title="Compatibility" aside="Judged from the Company Profile and the dossier">
                <div className={cx(card, "grid items-center gap-x-7 gap-y-4 !p-5 sm:grid-cols-[auto_1fr]")}>
                  <div className="flex flex-col items-center gap-2.5">
                    <Ring value={signal.fit ?? 0} size={116} width={10} tone={fitTone(signal.fit ?? 0)} label={`Fit ${signal.fit} of 100`}>
                      <span className="text-center">
                        <span className="num block font-display text-[38px] leading-none font-semibold tracking-[-0.012em]">{signal.fit}</span>
                        <span className="mt-0.5 block text-[11.5px] text-muted">of 100</span>
                      </span>
                    </Ring>
                    <Status tone="verified">Recommended: {d.recommendation.toLowerCase()}</Status>
                  </div>
                  <ul className="grid max-w-xl gap-3">
                    {d.reasoning.map((r) => (
                      <li key={r} className="flex gap-2.5 text-[14.5px] leading-snug">
                        <span className="mt-[2px] grid h-[18px] w-[18px] shrink-0 place-items-center rounded-full bg-verified-wash text-verified-ink" aria-hidden>
                          <Check size={11} strokeWidth={3} />
                        </span>
                        {r}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5">
                  <KV
                    rows={[
                      { label: "Business decision", value: <>{d.decision.value}<Cite n={d.decision.cite} /></> },
                      { label: "Purchasing capacity", value: <>{d.capacity.value}<Cite n={d.capacity.cite} /></> },
                      { label: "Urgency", value: <>{d.urgency.level}. {d.urgency.reason}<Cite n={d.urgency.cite} /></> },
                      {
                        label: "Target segment",
                        value: d.segment ? (
                          <>
                            {d.segment.name} <span className="text-muted">(decision-makers: {d.segment.decisionMakers})</span>
                          </>
                        ) : (
                          "Not in a target segment"
                        ),
                      },
                    ]}
                  />
                </div>

                <div className="mt-4 flex flex-wrap items-center gap-2 text-[13px]">
                  <label htmlFor="override" className="text-muted">
                    Disagree?
                  </label>
                  <select id="override" defaultValue="" className={field}>
                    <option value="" disabled>
                      Choose a reason
                    </option>
                    {["Wrong industry", "Already a client", "Too early", "Too late", "No fit", "Wrong service", "Other"].map((r) => (
                      <option key={r}>{r}</option>
                    ))}
                  </select>
                  <Button>Hold</Button>
                  <Button>Discard</Button>
                </div>
              </Section>

              <Section title="Service to pitch" aside="Picked from the Company Profile">
                <div className={cx(card, "flex flex-wrap items-center justify-between gap-3 ring-1 ring-brand/25 ring-inset")}>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-[15px] leading-snug font-semibold tracking-[-0.005em]">{d.primaryService.name}</span>
                      <span className="num rounded-md bg-brand-wash px-1.5 text-[11.5px] leading-[20px] font-medium text-brand-ink">{d.primaryService.id}</span>
                    </div>
                    <div className="mt-1 text-[13px] text-muted">{d.primaryService.angle}</div>
                  </div>
                  <Button variant="soft">Change service</Button>
                </div>
                <div className="mt-3 grid gap-2 sm:grid-cols-2">
                  {d.secondaryServices.map((s) => (
                    <div key={s.id} className="rounded-xl bg-paper px-3.5 py-2.5 text-[13px] ring-1 ring-rule ring-inset">
                      <div className="text-[12px] text-faint">Also fits</div>
                      <div className="font-medium">
                        {s.name} <span className="num text-[12px] font-normal text-faint">{s.id}</span>
                      </div>
                      <div className="mt-0.5 text-[12.5px] leading-snug text-muted">{s.angle}</div>
                    </div>
                  ))}
                </div>
              </Section>

              <Section title="Closest completed projects" aside="From the Project Database">
                <Table min={560}>
                  <thead>
                    <tr>
                      <th className={th}>Match</th>
                      <th className={th}>Project</th>
                      <th className={th}>In emails</th>
                    </tr>
                  </thead>
                  <tbody>
                    {d.projects.map((p) => (
                      <tr key={p.id}>
                        <td className={cx(td, "w-16")}>
                          <Ring value={p.similarity * 100} size={36} width={3.5} tone={p.similarity >= 0.8 ? "verified" : p.similarity >= 0.7 ? "brand" : "signal"} label={`Match ${p.similarity.toFixed(2)}`}>
                            <span className="num text-[11px] font-semibold">{p.similarity.toFixed(2).slice(1)}</span>
                          </Ring>
                        </td>
                        <td className={td}>
                          <div className="font-medium">{p.title}</div>
                          <div className="text-muted">
                            {p.client}. {p.why}
                          </div>
                        </td>
                        <td className={cx(td, "whitespace-nowrap")}>{p.permission}</td>
                      </tr>
                    ))}
                  </tbody>
                </Table>
              </Section>

              <Section title="Contacts" aside={d.segment ? `Looking for: ${d.segment.decisionMakers}` : undefined}>
                <Table min={620}>
                  <thead>
                    <tr>
                      <th className={th}>Person</th>
                      <th className={th}>Email</th>
                      <th className={th}>Found in</th>
                      <th className={th}>Check</th>
                      <th className={th}></th>
                    </tr>
                  </thead>
                  <tbody>
                    {d.contacts.map((c) => (
                      <tr key={c.name}>
                        <td className={cx(td, "min-w-[220px]")}>
                          <span className="flex items-center gap-2.5">
                            <Mono name={c.name.replace(/^Dr\. /, "")} size={32} round />
                            <span>
                              <span className="block font-medium">{c.name}</span>
                              <span className="block text-muted">{c.title}</span>
                            </span>
                          </span>
                        </td>
                        <td className={cx(td, !c.email && "text-faint")}>{c.email ?? "No email yet"}</td>
                        <td className={td}>{c.foundIn}</td>
                        <td className={td}>
                          <Status tone={contactTone[c.status]}>{c.status}</Status>
                          {c.verified && <div className="text-[12px] text-faint">Checked {shortDate(c.verified)}</div>}
                        </td>
                        <td className={cx(td, "text-right whitespace-nowrap")}>
                          {c.status === "Risky" && <Button variant="link">Use anyway</Button>}
                          {c.status === "Not found" && <Button variant="link">Find email</Button>}
                          {c.status === "Valid" && <span className="font-medium text-verified-ink">In the draft</span>}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </Table>
                <div className="mt-3 flex flex-wrap items-center gap-3">
                  <Button>Search Hunter.io</Button>
                  <Button variant="link">Add a contact by hand</Button>
                </div>
                <div className="mt-3">
                  <Note tone="signal">A risky address accepts all mail, so it cannot be confirmed. Using one is your call.</Note>
                </div>
              </Section>
            </>
          )}
        </div>

        <aside className="grid min-w-0 content-start gap-5">
          <Section title="Sources" aside={`${refs.length}`}>
            <Sources refs={refs} />
          </Section>

          {d && (
            <Section title="From the dossier" aside={`Updated ${shortDate(d.dossier.updated)}`}>
              <dl>
                {d.dossier.facts.map((f) => (
                  <div key={f.label} className="border-t border-rule py-2 first:border-0 first:pt-0">
                    <dt className="text-[12px] text-muted">{f.label}</dt>
                    <dd className="text-[13px]">
                      {f.value}
                      <Cite n={f.cite} />
                    </dd>
                  </div>
                ))}
              </dl>
              <div className="mt-1 rounded-xl bg-paper px-3 py-2.5 ring-1 ring-rule ring-inset">
                <p className="text-[12px] text-muted">Looked for and not found, so left blank</p>
                <p className="mt-0.5 text-[13px]">{d.dossier.notFound.join(", ")}</p>
              </div>
              <div className="mt-3">
                <Button variant="link" href="/dossiers/greenfern-hospitals">
                  Open the full dossier
                </Button>
              </div>
            </Section>
          )}
        </aside>
      </div>
    </>
  );
}
