import Link from "next/link";
import { ChevronRight, Lock } from "lucide-react";
import { Button, Mono, PageHeader, Section, Stat, Status, card, cardHover, cx } from "@/components/ui";
import { lakh } from "@/lib/data";
import { proposals } from "@/lib/modules";

export default function Proposals() {
  const priced = proposals.filter((p) => p.fee !== null);
  const value = priced.reduce((sum, p) => sum + (p.fee ?? 0), 0);
  const waiting = proposals.filter((p) => p.tone === "signal").length;
  const accepted = proposals.filter((p) => p.status === "Accepted").length;

  return (
    <>
      <PageHeader
        title="Proposals"
        lead="From what the client asked for to a signed acceptance. Claude writes the draft from the confirmed requirement; you set the fee and approve every send."
        actions={<Button variant="primary">Start from a requirement</Button>}
      />

      <div className="mb-5 grid grid-cols-2 gap-3 lg:grid-cols-4">
        <Stat flat tone="brand" label="Documents in work" value={proposals.length} note="Plans and proposals" />
        <Stat flat tone="signal" label="Waiting on you" value={waiting} note="A brief to confirm or a fee to set" />
        <Stat flat tone="sky" label="Value with a fee set" value={lakh(value)} note={`${priced.length} documents`} />
        <Stat flat tone="verified" label="Accepted" value={accepted} note="On the share page" />
      </div>

      <Section title="In work" aside={`${proposals.length} documents`}>
        <ul className="grid gap-2.5">
          {proposals.map((p) => (
            <li key={p.id} className={cx(card, cardHover, "relative grid items-center gap-x-5 gap-y-3 md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)_100px_176px_20px]")}>
              <div className="flex min-w-0 items-center gap-3">
                <Mono name={p.client.replace(/^A /, "")} size={42} />
                <div className="min-w-0">
                  <Link href={`/proposals/${p.id}`} className="block truncate text-[15px] leading-snug font-semibold tracking-[-0.005em] after:absolute after:inset-0 after:rounded-2xl">
                    {p.client}
                  </Link>
                  <div className="truncate text-[12.5px] text-muted">
                    {p.kind} <span className="num text-faint">{p.ref}</span>
                  </div>
                </div>
              </div>
              <div className="min-w-0">
                <div className="text-[13px] font-medium">{p.service}</div>
                <div className="text-[12.5px] leading-snug text-muted">{p.activity}</div>
              </div>
              <div className="md:text-right">
                <div className="text-[11.5px] text-faint">Fee</div>
                <div className={cx("num font-display text-[19px] leading-tight font-semibold tracking-[-0.012em]", p.fee === null && "!text-[14px] !font-medium text-faint")}>
                  {p.fee === null ? "Not set" : lakh(p.fee)}
                </div>
              </div>
              <div>
                <Status tone={p.tone}>{p.status}</Status>
              </div>
              <ChevronRight size={16} className="hidden text-faint md:block" aria-hidden />
            </li>
          ))}
        </ul>
        <p className="mt-4 flex items-center gap-1.5 text-[12.5px] text-faint">
          <Lock size={12} aria-hidden />
          Fees are visible to managers and the commercial owner only.
        </p>
      </Section>
    </>
  );
}
