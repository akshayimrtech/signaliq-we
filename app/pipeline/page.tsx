import { ArrowRight, CalendarDays } from "lucide-react";
import { Button, Meter, Mono, PageHeader, Ring, Section, Stat, Tag, card, cardHover, cx } from "@/components/ui";
import { lakh } from "@/lib/data";
import { gate, money, opportunities, pipelineStages } from "@/lib/modules";

/* Stages run from a qualified lead to signed work, so the colour runs from blue to green. */
const stageColour = ["#2f80ff", "#2b93ee", "#22a5cf", "#1da9b5", "#18a9a0", "#12a676"];

export default function Pipeline() {
  const open = opportunities.filter((o) => o.stage !== "Signed");
  const openValue = open.reduce((n, o) => n + o.value, 0);
  const share = Math.round((money.signed / money.target) * 100);

  return (
    <>
      <PageHeader
        title="Pipeline"
        lead="A lead becomes an opportunity only when the qualification form is complete. Bookings, invoices and cash are counted separately."
        actions={<Button variant="primary">Qualify a lead</Button>}
      />

      <div className="mb-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
        <div className="flex items-center gap-5 rounded-[18px] bg-wash p-4 sm:col-span-2 lg:col-span-1">
          <Ring value={money.signed} max={money.target} size={92} width={9} tone="verified" label={`${share}% of this month's target signed`}>
            <span className="num font-display text-[22px] leading-none font-semibold tracking-[-0.012em]">{share}%</span>
          </Ring>
          <div>
            <div className="text-[12.5px] text-muted">Signed this month</div>
            <div className="num mt-1 font-display text-[32px] leading-none font-semibold tracking-[-0.012em]">{lakh(money.signed)}</div>
            <div className="num mt-1.5 text-[12.5px] text-muted">of a {lakh(money.target)} target for signed bookings</div>
          </div>
        </div>
        <Stat flat tone="sky" label="Invoiced" value={lakh(money.invoiced)} note="Advance, 50%" />
        <Stat flat tone="verified" label="Cash received" value={lakh(money.cash)} note="Against invoices" />
        <Stat flat tone="brand" label="Open pipeline" value={lakh(openValue)} note={`${open.length} opportunities`} />
      </div>

      <Section title="Opportunities" aside="One column for each stage. The value is the fee under discussion.">
        <div className="overflow-x-auto">
          <ol className="grid min-w-[1010px] gap-2.5" style={{ gridTemplateColumns: `repeat(${pipelineStages.length}, minmax(0, 1fr))` }}>
            {pipelineStages.map((stage, i) => {
              const rows = opportunities.filter((o) => o.stage === stage);
              const sum = rows.reduce((n, o) => n + o.value, 0);
              return (
                <li key={stage} className="min-w-0">
                  <div className="mb-2.5">
                    <span className="block h-1 rounded-full" style={{ background: stageColour[i % stageColour.length] }} aria-hidden />
                    <div className="mt-2.5 flex items-baseline justify-between gap-2">
                      <h3 className="text-[13px] leading-tight font-semibold">{stage}</h3>
                      <span className="num text-[12px] whitespace-nowrap text-muted">{rows.length ? lakh(sum) : "None"}</span>
                    </div>
                  </div>
                  <ul className="grid gap-2.5">
                    {rows.length === 0 && <li className="rounded-2xl border border-dashed border-rule-strong px-3 py-6 text-center text-[12.5px] text-faint">Nothing at this stage</li>}
                    {rows.map((o) => {
                      const yours = o.next.startsWith("Set") || o.next.includes("follow up");
                      return (
                        <li key={o.company} className={cx(card, cardHover, "!p-3.5")}>
                          <div className="flex items-center gap-2.5">
                            <Mono name={o.company.replace(/^A /, "")} size={30} />
                            <div className="min-w-0 text-[13px] leading-tight font-semibold">{o.company}</div>
                          </div>
                          <p className="mt-2.5 text-[12.5px] leading-snug text-muted">{o.service}</p>
                          <div className="num mt-2 font-display text-[21px] leading-none font-semibold tracking-[-0.012em]">{lakh(o.value)}</div>
                          <div className="mt-2.5 flex flex-wrap items-center gap-x-2.5 gap-y-1.5 text-[12px] text-muted">
                            <Tag>{o.channel}</Tag>
                            <span className="num inline-flex items-center gap-1 whitespace-nowrap">
                              <CalendarDays size={12} aria-hidden />
                              {o.close}
                            </span>
                          </div>
                          <p
                            className={cx(
                              "mt-3 flex items-start gap-1.5 rounded-[10px] px-2.5 py-2 text-[12px] leading-snug",
                              yours ? "bg-signal-wash text-signal-ink" : "bg-wash text-muted",
                            )}
                          >
                            <ArrowRight size={13} className="mt-[1px] shrink-0" aria-hidden />
                            {o.next}
                          </p>
                        </li>
                      );
                    })}
                  </ul>
                </li>
              );
            })}
          </ol>
        </div>
      </Section>

      <Section title="Waiting at the gate" aside="Not opportunities yet. Each needs its qualification form finished." className="mt-5">
        <ul className="grid gap-3 md:grid-cols-2">
          {gate.map((g) => (
            <li key={g.lead} className={card}>
              <div className="flex items-center gap-3">
                <Ring value={g.have} max={g.of} size={44} width={4.5} tone="signal" label={`${g.have} of ${g.of} recorded`}>
                  <span className="num text-[11.5px] font-semibold">
                    {g.have}/{g.of}
                  </span>
                </Ring>
                <div className="min-w-0 flex-1">
                  <div className="text-[13.5px] font-semibold">{g.lead}</div>
                  <div className="num text-[12.5px] text-muted">
                    {g.have} of {g.of} answers recorded
                  </div>
                </div>
                <Button variant="soft">Open the form</Button>
              </div>
              <div className="mt-3">
                <Meter value={g.have} max={g.of} tone="signal" />
              </div>
              <p className="mt-2.5 text-[12.5px] leading-snug text-muted">Still needed: {g.missing.join(", ").toLowerCase()}.</p>
            </li>
          ))}
        </ul>
        <p className="mt-4 max-w-2xl text-[12.5px] text-faint">The form is filled in from the dossier first. You confirm each line. Purchasing capacity is recorded with its evidence or marked unknown.</p>
      </Section>
    </>
  );
}
