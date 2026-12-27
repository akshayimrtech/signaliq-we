import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Mono, PageHeader, Ring, Section, Status, card, cardHover, cx } from "@/components/ui";
import { shortDate } from "@/lib/data";
import { dossierList } from "@/lib/modules";

const spend = { used: 5870, cap: 6000 };
const built = { done: 6, of: 7 };

export default function Dossiers() {
  return (
    <>
      <PageHeader
        title="Dossiers"
        lead="A researched file on every company the system works on. Every fact carries its source. What was looked for and not found is left blank, never guessed."
      />

      <div className="mb-5 grid gap-3 md:grid-cols-2">
        <div className="flex items-center gap-4 rounded-[18px] bg-wash p-4">
          <Ring value={built.done} max={built.of} size={64} width={7} tone="brand" label={`${built.done} of ${built.of} dossiers built`}>
            <span className="num font-display text-[17px] leading-none font-semibold tracking-[-0.012em]">
              {built.done}/{built.of}
            </span>
          </Ring>
          <div>
            <div className="text-[13.5px] font-semibold">Dossiers built</div>
            <div className="text-[12.5px] leading-snug text-muted">For the companies whose signal matches a saved view</div>
          </div>
        </div>
        <div className="flex items-center gap-4 rounded-[18px] bg-wash p-4">
          <Ring value={spend.used} max={spend.cap} size={64} width={7} tone="signal" label="Research spend this month">
            <span className="num font-display text-[17px] leading-none font-semibold tracking-[-0.012em]">{Math.round((spend.used / spend.cap) * 100)}%</span>
          </Ring>
          <div>
            <div className="num text-[13.5px] font-semibold">
              ₹{spend.used.toLocaleString("en-IN")} of ₹{spend.cap.toLocaleString("en-IN")} research spend
            </div>
            <div className="text-[12.5px] leading-snug text-muted">This month. At the cap a dossier is queued, not dropped.</div>
          </div>
        </div>
      </div>

      <Section title="Companies" aside={`${dossierList.length} dossiers`}>
        <ul className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
          {dossierList.map((d) => (
            <li key={d.id} className={cx(card, cardHover, "relative flex flex-col")}>
              <div className="flex items-start gap-3">
                <Mono name={d.company} size={42} />
                <div className="min-w-0 flex-1">
                  <Link href={`/dossiers/${d.id}`} className="block text-[15px] leading-snug font-semibold tracking-[-0.005em] after:absolute after:inset-0 after:rounded-2xl">
                    {d.company}
                  </Link>
                  <div className="text-[12.5px] text-muted">{d.city}</div>
                </div>
                <Ring value={d.completeness} size={42} width={4} tone={d.completeness >= 80 ? "verified" : d.completeness >= 60 ? "brand" : "signal"} label={`${d.completeness}% complete`}>
                  <span className="num text-[11px] font-semibold">{d.completeness}</span>
                </Ring>
              </div>
              <div className="mt-3.5 flex flex-wrap items-center gap-2">
                <Status tone={d.state === "Current" ? "verified" : "signal"}>{d.state}</Status>
                <span className={cx("text-[12.5px]", d.segment.startsWith("Not") ? "text-faint" : "text-muted")}>{d.segment}</span>
              </div>
              <p className="mt-3 flex-1 text-[13px] leading-snug">{d.lastChange}</p>
              <div className="mt-3.5 flex items-center justify-between border-t border-rule pt-3 text-[12.5px] text-muted">
                <span className="num">Updated {shortDate(d.updated)}</span>
                <span className="inline-flex items-center gap-0.5 font-semibold text-brand-ink" aria-hidden>
                  Open
                  <ChevronRight size={14} strokeWidth={2.4} />
                </span>
              </div>
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
