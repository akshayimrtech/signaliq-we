import { notFound } from "next/navigation";
import { Button, Cite, Meter, Note, PageHeader, Section, Sources, Tag, cx, field } from "@/components/ui";
import { fullDate, shortDate } from "@/lib/data";
import { dossier, dossierList } from "@/lib/modules";

export function generateStaticParams() {
  return dossierList.map((d) => ({ id: d.id }));
}

export default async function DossierPage(props: PageProps<"/dossiers/[id]">) {
  const { id } = await props.params;
  const row = dossierList.find((d) => d.id === id);
  if (!row) notFound();

  if (id !== dossier.id) {
    return (
      <>
        <PageHeader crumb={{ label: "Dossiers", href: "/dossiers" }} kicker="Dossier" title={row.company} />
        <Note>This sample holds one full dossier. Open Greenfern Hospitals to see the layout.</Note>
      </>
    );
  }

  const d = dossier;
  return (
    <>
      <PageHeader
        crumb={{ label: "Dossiers", href: "/dossiers" }}
        kicker="Dossier"
        title={d.company}
        actions={
          <>
            <Button>Refresh now</Button>
            <Button>Export with sources</Button>
          </>
        }
      />

      <div className="-mt-4 mb-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-[13px]">
        <Tag>{d.segment}</Tag>
        <span className="flex items-center gap-2">
          <span className="num font-semibold">{d.completeness}% complete</span>
          <span className="w-20">
            <Meter value={d.completeness} max={100} />
          </span>
          <span className="text-muted">
            {d.filled} of {d.fields} fields
          </span>
        </span>
        <span className="text-muted">
          Updated {fullDate(d.updated)}, next refresh {fullDate(d.nextRefresh)}
        </span>
      </div>

      <div className="grid gap-x-10 gap-y-10 lg:grid-cols-[168px_minmax(0,1fr)_288px]">
        <nav aria-label="Dossier sections" className="hidden lg:block">
          <ol className="sticky top-6 border-t-2 border-ink pt-2 text-[13px]">
            {d.sections.map((s) => (
              <li key={s.n}>
                <a href={`#s-${s.n}`} className="flex gap-2 py-1 decoration-rule-strong underline-offset-4 hover:underline">
                  <span className="num w-4 text-faint">{s.n}</span>
                  {s.name}
                </a>
              </li>
            ))}
            <li className="mt-2 border-t border-rule pt-2 text-[12px] leading-relaxed text-faint">Also held: {d.otherSections.join(", ").toLowerCase()}.</li>
          </ol>
        </nav>

        <div className="grid min-w-0 content-start gap-9">
          {d.sections.map((s) => (
            <Section key={s.n} id={`s-${s.n}`} title={`${s.n}. ${s.name}`} aside={`${s.facts.filter((f) => f.value).length} of ${s.facts.length} found`}>
              <dl>
                {s.facts.map((f) => (
                  <div key={f.label} className="grid gap-x-4 gap-y-0.5 border-b border-rule py-2.5 last:border-0 sm:grid-cols-[190px_1fr]">
                    <dt className="text-[13px] text-muted">{f.label}</dt>
                    <dd className={cx("text-[13px]", !f.value && "text-faint")}>
                      {f.value ? (
                        <>
                          {f.value}
                          {f.cite && <Cite n={f.cite} />}
                        </>
                      ) : (
                        <span className="flex flex-wrap items-baseline justify-between gap-2">
                          Looked for, not found
                          <Button variant="link">Research this gap</Button>
                        </span>
                      )}
                    </dd>
                  </div>
                ))}
              </dl>
            </Section>
          ))}

          <Section title="Timeline" aside="Every dated event, newest first">
            <ol>
              {d.timeline.map((t) => (
                <li key={t.text} className="grid grid-cols-[64px_1fr_auto] items-baseline gap-x-4 border-b border-rule py-2.5 last:border-0">
                  <span className="num text-[13px] font-semibold">{shortDate(t.date)}</span>
                  <span className="text-[13px]">
                    {t.text}
                    {t.cite && <Cite n={t.cite} />}
                  </span>
                  <span className="text-[12px] text-faint">{t.kind}</span>
                </li>
              ))}
            </ol>
          </Section>

          <Section title="Analysis" aside="Written from the facts above. Not a fact itself.">
            <div className="grid gap-x-10 gap-y-5 pt-1 sm:grid-cols-2">
              <div>
                <h3 className="mb-1 text-[12px] text-muted">Likely research needs</h3>
                <ul className="space-y-1.5 font-serif text-[16.5px] leading-snug">
                  {d.analysis.needs.map((n) => (
                    <li key={n}>{n}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="mb-1 text-[12px] text-muted">Open questions for the first conversation</h3>
                <ul className="space-y-1.5 text-[13px]">
                  {d.analysis.questions.map((q) => (
                    <li key={q}>{q}</li>
                  ))}
                </ul>
              </div>
            </div>
          </Section>

          <Section title="Ask this dossier" aside="Answers come only from the stored facts">
            <form className="flex gap-2 pt-1">
              <label htmlFor="ask" className="sr-only">
                Question
              </label>
              <input id="ask" defaultValue={d.ask.q} className={cx(field, "min-w-0 flex-1")} />
              <Button variant="primary" type="submit">
                Ask
              </Button>
            </form>
            <p className="mt-3 font-serif text-[17px] leading-snug">
              {d.ask.a}
              <Cite n={d.ask.cite} />
            </p>
            <p className="mt-2 text-[12px] text-faint">When the dossier does not hold the answer, it says so.</p>
          </Section>
        </div>

        <aside className="min-w-0">
          <div className="lg:sticky lg:top-6">
            <Section title="Sources" aside={`${d.refs.length}`}>
              <Sources refs={d.refs} />
            </Section>
          </div>
        </aside>
      </div>
    </>
  );
}
