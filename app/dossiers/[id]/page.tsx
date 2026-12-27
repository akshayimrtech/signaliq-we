import { notFound } from "next/navigation";
import { CircleHelp, Lightbulb, Sparkles } from "lucide-react";
import { Button, Cite, IconTile, Mono, Note, PageHeader, Ring, Section, Sources, Tag, card, cx, field } from "@/components/ui";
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
        title={
          <span className="flex items-center gap-3">
            <Mono name={d.company} size={44} />
            {d.company}
          </span>
        }
        actions={
          <>
            <Button>Refresh now</Button>
            <Button>Export with sources</Button>
          </>
        }
      />

      <div className="mb-6 flex flex-wrap items-center gap-x-6 gap-y-3 rounded-[18px] bg-wash p-4 text-[13px]">
        <span className="flex items-center gap-3">
          <Ring value={d.completeness} size={48} width={5} tone="brand" label={`${d.completeness}% complete`}>
            <span className="num text-[12px] font-semibold">{d.completeness}%</span>
          </Ring>
          <span>
            <span className="block font-semibold">
              <span className="num">{d.filled}</span> of <span className="num">{d.fields}</span> fields found
            </span>
            <span className="block text-[12.5px] text-muted">The rest were looked for and left blank</span>
          </span>
        </span>
        <Tag tone="brand">{d.segment}</Tag>
        <span className="text-muted sm:ml-auto">
          Updated {fullDate(d.updated)}, next refresh {fullDate(d.nextRefresh)}
        </span>
      </div>

      <div className="grid gap-5 lg:grid-cols-[176px_minmax(0,1fr)_300px]">
        <nav aria-label="Dossier sections" className="hidden lg:block">
          <ol className="sticky top-6 text-[13px]">
            {d.sections.map((s) => (
              <li key={s.n}>
                <a href={`#s-${s.n}`} className="flex items-center gap-2.5 rounded-[10px] px-2 py-1.5 text-ink/80 transition-colors duration-150 hover:bg-wash hover:text-ink">
                  <span className="num grid h-5 w-5 shrink-0 place-items-center rounded-md bg-wash text-[11px] font-semibold text-muted">{s.n}</span>
                  {s.name}
                </a>
              </li>
            ))}
            <li className="mt-3 border-t border-rule px-2 pt-3 text-[12px] leading-relaxed text-faint">Also held: {d.otherSections.join(", ").toLowerCase()}.</li>
          </ol>
        </nav>

        <div className="grid min-w-0 content-start gap-5">
          {d.sections.map((s) => (
            <Section key={s.n} id={`s-${s.n}`} title={`${s.n}. ${s.name}`} aside={`${s.facts.filter((f) => f.value).length} of ${s.facts.length} found`}>
              <dl>
                {s.facts.map((f) => (
                  <div key={f.label} className="grid gap-x-4 gap-y-0.5 border-t border-rule py-2.5 first:border-0 first:pt-0 sm:grid-cols-[190px_1fr]">
                    <dt className="text-[12.5px] text-muted">{f.label}</dt>
                    <dd className={cx("text-[13px]", !f.value && "text-faint")}>
                      {f.value ? (
                        <>
                          {f.value}
                          {f.cite && <Cite n={f.cite} />}
                        </>
                      ) : (
                        <span className="flex flex-wrap items-center justify-between gap-2">
                          <span className="inline-flex items-center gap-1.5">
                            <span className="h-1.5 w-1.5 rounded-full border border-faint" aria-hidden />
                            Looked for, not found
                          </span>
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
            <ol className="relative ml-1.5 border-l-2 border-rule">
              {d.timeline.map((t, i) => (
                <li key={t.text} className="relative pb-4 pl-5 last:pb-0">
                  <span className={cx("absolute top-[5px] -left-[7px] h-3 w-3 rounded-full ring-[3px] ring-wash", i === 0 ? "bg-brand" : "bg-rule-strong")} aria-hidden />
                  <div className="flex flex-wrap items-baseline gap-x-2.5 text-[12.5px]">
                    <span className="num font-semibold">{shortDate(t.date)}</span>
                    <span className="text-faint">{t.kind}</span>
                  </div>
                  <p className="mt-0.5 text-[13.5px] leading-snug">
                    {t.text}
                    {t.cite && <Cite n={t.cite} />}
                  </p>
                </li>
              ))}
            </ol>
          </Section>

          <Section title="Analysis" aside="Written from the facts above. Not a fact itself.">
            <div className="grid gap-3 sm:grid-cols-2">
              <div className={card}>
                <h3 className="mb-3 flex items-center gap-2.5 text-[13.5px] font-semibold">
                  <IconTile icon={Lightbulb} tone="brand" size={30} />
                  Likely research needs
                </h3>
                <ul className="grid gap-2.5 text-[13.5px] leading-snug">
                  {d.analysis.needs.map((n) => (
                    <li key={n} className="flex gap-2.5">
                      <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-brand" aria-hidden />
                      {n}
                    </li>
                  ))}
                </ul>
              </div>
              <div className={card}>
                <h3 className="mb-3 flex items-center gap-2.5 text-[13.5px] font-semibold">
                  <IconTile icon={CircleHelp} tone="sky" size={30} />
                  Questions for the first conversation
                </h3>
                <ul className="grid gap-2.5 text-[13.5px] leading-snug">
                  {d.analysis.questions.map((q) => (
                    <li key={q} className="flex gap-2.5">
                      <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-sky" aria-hidden />
                      {q}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Section>

          <Section title="Ask this dossier" aside="Answers come only from the stored facts">
            <form className="flex gap-2">
              <label htmlFor="ask" className="sr-only">
                Question
              </label>
              <input id="ask" defaultValue={d.ask.q} className={cx(field, "!h-10 min-w-0 flex-1 !rounded-[12px] !px-3.5")} />
              <Button variant="primary" type="submit">
                Ask
              </Button>
            </form>
            <div className={cx(card, "mt-3 flex gap-3")}>
              <IconTile icon={Sparkles} tone="brand" size={30} />
              <p className="pt-1 text-[14px] leading-snug">
                {d.ask.a}
                <Cite n={d.ask.cite} />
              </p>
            </div>
            <p className="mt-2.5 text-[12px] text-faint">When the dossier does not hold the answer, it says so.</p>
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
