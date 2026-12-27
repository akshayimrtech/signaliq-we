import { notFound } from "next/navigation";
import { StepRail } from "@/components/StepRail";
import { Button, Cite, Confidence, KV, Note, PageHeader, Section, Sources, Status, Table, Tag, cx, field, td, th, type Tone } from "@/components/ui";
import { details, fullDate, getSignal, shortDate, signals, typeName, type Contact } from "@/lib/data";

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
        kicker={signal.company}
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

      <div className="-mt-4 mb-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px]">
        <Tag tone="signal">{typeName(signal.type)}</Tag>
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

      <div className="grid gap-x-12 gap-y-10 lg:grid-cols-[minmax(0,1fr)_300px]">
        <div className="grid min-w-0 content-start gap-10">
          {!d && (
            <Section title="Compatibility">
              <p className="max-w-xl pt-2 font-serif text-[20px] leading-snug">This signal has not been assessed yet.</p>
              <p className="mt-2 max-w-xl text-[13px] text-muted">
                Running compatibility matches one service from the Company Profile and three completed projects, and records why. Nothing is sent.
              </p>
              <div className="mt-4">
                <Button variant="primary">Run compatibility</Button>
              </div>
            </Section>
          )}

          {d && (
            <>
              <Section title="Compatibility" aside="Judged from the Company Profile and the dossier">
                <div className="grid gap-x-10 gap-y-4 pt-2 sm:grid-cols-[150px_1fr]">
                  <div>
                    <div className="flex items-baseline gap-1.5">
                      <span className="num font-serif text-[56px] leading-none font-medium">{signal.fit}</span>
                      <span className="text-[13px] text-muted">of 100</span>
                    </div>
                    <div className="mt-2">
                      <Status tone="verified">Recommended: {d.recommendation.toLowerCase()}</Status>
                    </div>
                  </div>
                  <ul className="max-w-xl space-y-2 font-serif text-[17px] leading-snug">
                    {d.reasoning.map((r) => (
                      <li key={r}>{r}</li>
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
                <div className="flex flex-wrap items-start justify-between gap-3 border-b border-rule py-3">
                  <div>
                    <div className="font-serif text-[19px] leading-snug">
                      {d.primaryService.name} <span className="num font-sans text-[12px] text-faint">{d.primaryService.id}</span>
                    </div>
                    <div className="mt-0.5 text-[13px] text-muted">{d.primaryService.angle}</div>
                  </div>
                  <Button variant="link">Change service</Button>
                </div>
                {d.secondaryServices.map((s) => (
                  <div key={s.id} className="border-b border-rule py-2 text-[13px] last:border-0">
                    <span className="text-muted">Also fits:</span> {s.name} <span className="num text-[12px] text-faint">{s.id}</span>
                    <span className="text-muted">. {s.angle}</span>
                  </div>
                ))}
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
                        <td className={cx(td, "num w-14 font-semibold")}>{p.similarity.toFixed(2)}</td>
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
                        <td className={cx(td, "min-w-[190px]")}>
                          <div className="font-medium">{c.name}</div>
                          <div className="text-muted">{c.title}</div>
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
                          {c.status === "Valid" && <span className="text-verified-ink">In the draft</span>}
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

        <aside className="grid min-w-0 content-start gap-9">
          <Section title="Sources" aside={`${refs.length}`}>
            <Sources refs={refs} />
          </Section>

          {d && (
            <Section title="From the dossier" aside={`Updated ${shortDate(d.dossier.updated)}`}>
              <dl>
                {d.dossier.facts.map((f) => (
                  <div key={f.label} className="border-b border-rule py-2">
                    <dt className="text-[12px] text-muted">{f.label}</dt>
                    <dd className="text-[13px]">
                      {f.value}
                      <Cite n={f.cite} />
                    </dd>
                  </div>
                ))}
              </dl>
              <p className="pt-2.5 text-[12px] text-muted">Looked for and not found, so left blank:</p>
              <p className="text-[13px]">{d.dossier.notFound.join(", ")}</p>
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
