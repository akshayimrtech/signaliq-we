import { Button, KV, PageHeader, Progress, Section, Table, cx, td, th } from "@/components/ui";
import { lanes, partnerStages, partnerTargets, partners, touches } from "@/lib/modules";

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

      <div className="mb-10 grid gap-x-12 sm:grid-cols-3">
        {partnerTargets.map((t) => (
          <Progress key={t.label} label={t.label} value={t.value} max={t.max} tone="signal" />
        ))}
      </div>

      <Section title="By stage" aside={`${partners.length} firms in work`}>
        <div className="overflow-x-auto">
          <div className="grid min-w-[980px] grid-cols-5 gap-x-6">
            {partnerStages.map((stage) => {
              const list = partners.filter((p) => p.stage === stage);
              return (
                <div key={stage}>
                  <div className="flex items-baseline justify-between border-b border-rule-strong py-2 text-[12px]">
                    <span className="font-medium text-muted">{stage}</span>
                    <span className="num text-faint">{list.length}</span>
                  </div>
                  <ul>
                    {list.map((p) => (
                      <li key={p.firm} className="border-b border-rule py-2.5">
                        <div className="text-[13px] leading-snug font-medium">{p.firm}</div>
                        <div className="text-[12px] text-muted">
                          {p.category}, {p.city}
                        </div>
                        <div className={cx("mt-1 text-[12px]", p.next.includes("Approve") || p.next.includes("due") ? "text-signal-ink" : "text-faint")}>{p.next}</div>
                      </li>
                    ))}
                    {list.length === 0 && <li className="py-2.5 text-[12px] text-faint">None</li>}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </Section>

      <Section title="Touches due" aside="A touch goes out only with a real reason" className="mt-10">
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
                  <div className="font-medium">{t.firm}</div>
                  <div className="text-muted">{t.category}</div>
                </td>
                <td className={cx(td, "num whitespace-nowrap", t.due.startsWith("Overdue") && "text-alert")}>{t.due}</td>
                <td className={cx(td, "whitespace-nowrap")}>{t.cadence}</td>
                <td className={cx(td, "max-w-sm", t.reason.startsWith("No real") && "text-muted")}>{t.reason}</td>
                <td className={cx(td, "text-right whitespace-nowrap")}>{!t.reason.startsWith("No real") && <Button variant="link">Draft the touch</Button>}</td>
              </tr>
            ))}
          </tbody>
        </Table>
      </Section>

      <Section title="Lanes and playbooks" aside="20 categories in three lanes" className="mt-10">
        <div className="grid gap-x-10 gap-y-8 pt-1 lg:grid-cols-3">
          {lanes.map((lane) => (
            <div key={lane.n}>
              <h3 className="font-serif text-[20px] leading-snug">
                <span className="num mr-2 font-sans text-[12px] text-faint">Lane {lane.n}</span>
                {lane.name}
              </h3>
              <p className="mt-1 text-[13px] text-muted">{lane.approach}</p>
              <div className="mt-2">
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
