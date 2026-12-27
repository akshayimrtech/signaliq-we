import { Button, KV, Mono, PageHeader, Ring, Section, Status, Table, card, cardHover, cx, td, th } from "@/components/ui";
import { lanes, partnerStages, partnerTargets, partners, touches } from "@/lib/modules";

/* From first contact to a live introduction: blue to green. */
const stageColour = ["#2f80ff", "#2b93ee", "#22a5cf", "#18a9a0", "#12a676"];
const laneTone = ["brand", "sky", "verified"] as const;

export default function Partners() {
  return (
    <>
      <PageHeader
        title="Partners"
        lead="Firms that can refer or share work, moved from first contact to a live introduction and then kept in regular touch."
        actions={
          <>
            <Button>Import a list</Button>
            <Button variant="primary">Add a firm</Button>
          </>
        }
      />

      <div className="mb-5 grid gap-3 sm:grid-cols-3">
        {partnerTargets.map((t) => (
          <div key={t.label} className="flex items-center gap-4 rounded-[18px] bg-wash p-4">
            <Ring value={t.value} max={t.max} size={60} width={6.5} tone={t.value >= t.max ? "verified" : "sky"} label={`${t.value} of ${t.max}`}>
              <span className="num font-display text-[17px] leading-none font-semibold tracking-[-0.012em]">{t.value}</span>
            </Ring>
            <div>
              <div className="text-[13.5px] leading-snug font-semibold">{t.label}</div>
              <div className="num text-[12.5px] text-muted">
                {t.value} of a target of {t.max}
              </div>
            </div>
          </div>
        ))}
      </div>

      <Section title="By stage" aside={`${partners.length} firms in work`}>
        <div className="overflow-x-auto">
          <div className="grid min-w-[1000px] grid-cols-5 gap-3">
            {partnerStages.map((stage, i) => {
              const list = partners.filter((p) => p.stage === stage);
              return (
                <div key={stage} className="min-w-0">
                  <span className="block h-1 rounded-full" style={{ background: stageColour[i] }} aria-hidden />
                  <div className="mt-2.5 mb-2.5 flex items-baseline justify-between gap-2">
                    <h3 className="text-[13px] leading-tight font-semibold">{stage}</h3>
                    <span className="num rounded-full bg-paper px-1.5 text-[11px] leading-[18px] font-semibold text-muted">{list.length}</span>
                  </div>
                  <ul className="grid gap-2.5">
                    {list.map((p) => {
                      const yours = p.next.includes("Approve") || p.next.includes("due");
                      return (
                        <li key={p.firm} className={cx(card, cardHover, "!p-3.5")}>
                          <div className="flex items-center gap-2.5">
                            <Mono name={p.firm} size={30} />
                            <div className="min-w-0 text-[13px] leading-tight font-semibold">{p.firm}</div>
                          </div>
                          <div className="mt-2 text-[12.5px] leading-snug text-muted">
                            {p.category}, {p.city}
                          </div>
                          <p className={cx("mt-2.5 rounded-[10px] px-2.5 py-1.5 text-[12px] leading-snug", yours ? "bg-signal-wash text-signal-ink" : "bg-wash text-muted")}>{p.next}</p>
                        </li>
                      );
                    })}
                    {list.length === 0 && <li className="rounded-2xl border border-dashed border-rule-strong px-3 py-5 text-center text-[12.5px] text-faint">No firms here yet</li>}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </Section>

      <Section title="Touches due" aside="A touch goes out only with a real reason" className="mt-5">
        <Table min={760}>
          <thead>
            <tr>
              <th className={th}>Firm</th>
              <th className={th}>Due</th>
              <th className={th}>Cadence</th>
              <th className={th}>Reason for writing</th>
              <th className={th}></th>
            </tr>
          </thead>
          <tbody>
            {touches.map((t) => (
              <tr key={t.firm}>
                <td className={td}>
                  <span className="flex items-center gap-2.5">
                    <Mono name={t.firm} size={32} />
                    <span>
                      <span className="block font-medium">{t.firm}</span>
                      <span className="block text-muted">{t.category}</span>
                    </span>
                  </span>
                </td>
                <td className={cx(td, "num align-middle whitespace-nowrap")}>{t.due.startsWith("Overdue") ? <Status tone="alert">{t.due}</Status> : t.due}</td>
                <td className={cx(td, "align-middle whitespace-nowrap")}>{t.cadence}</td>
                <td className={cx(td, "max-w-sm align-middle", t.reason.startsWith("No real") && "text-muted")}>{t.reason}</td>
                <td className={cx(td, "text-right align-middle whitespace-nowrap")}>{!t.reason.startsWith("No real") && <Button variant="soft">Draft the touch</Button>}</td>
              </tr>
            ))}
          </tbody>
        </Table>
      </Section>

      <Section title="Lanes and playbooks" aside="20 categories in three lanes" className="mt-5">
        <div className="grid gap-3 lg:grid-cols-3">
          {lanes.map((lane, i) => (
            <div key={lane.n} className={cx(card, "!p-5")}>
              <Status tone={laneTone[i % 3]}>Lane {lane.n}</Status>
              <h3 className="mt-2.5 font-display text-[19px] leading-snug font-semibold tracking-[-0.012em]">{lane.name}</h3>
              <p className="mt-1 text-[13px] leading-relaxed text-muted">{lane.approach}</p>
              <div className="mt-4">
                <KV
                  stack
                  rows={[
                    { label: "Positioning", value: lane.playbook.positioning },
                    { label: "The ask", value: lane.playbook.ask },
                    { label: "Avoid", value: lane.playbook.avoid },
                    { label: "Categories", value: lane.categories.join(", ") },
                  ]}
                />
              </div>
            </div>
          ))}
        </div>
      </Section>
    </>
  );
}
