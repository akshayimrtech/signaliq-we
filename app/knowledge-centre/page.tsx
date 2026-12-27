import { AddSource } from "@/components/AddSource";
import { PageHeader, Section, Status, Table, cx, td, th, type Tone } from "@/components/ui";
import { sources, type SourceRow } from "@/lib/data";

const statusTone: Record<SourceRow["status"], Tone> = {
  Active: "verified",
  Paused: "neutral",
  Failing: "alert",
  "Manual only": "signal",
};

const todayCounts = [
  { n: "55", label: "sources" },
  { n: "318", label: "items fetched today" },
  { n: "14", label: "signals created today" },
  { n: "9", label: "duplicates merged today" },
];

export default function KnowledgeCentre() {
  return (
    <>
      <PageHeader
        title="Knowledge Centre"
        lead="Every signal is read from a source listed here. Paste a link, check what it would produce, and save it."
      />

      <AddSource />

      <ul className="my-9 flex flex-wrap gap-x-10 gap-y-3">
        {todayCounts.map((c) => (
          <li key={c.label} className="flex items-baseline gap-2">
            <span className="num font-serif text-[30px] leading-none font-medium">{c.n}</span>
            <span className="text-[13px] text-muted">{c.label}</span>
          </li>
        ))}
      </ul>

      <Section title="Sources" aside="Ranked by signals that were pursued">
        <Table min={900}>
          <thead>
            <tr>
              <th className={th}>Source</th>
              <th className={th}>Kind</th>
              <th className={th}>Read for</th>
              <th className={th}>Fetch</th>
              <th className={th}>Last success</th>
              <th className={cx(th, "text-right")}>Items</th>
              <th className={cx(th, "text-right")}>Signals</th>
              <th className={cx(th, "text-right")}>Pursued</th>
              <th className={cx(th, "text-right")}>Replies</th>
              <th className={th}>Status</th>
            </tr>
          </thead>
          <tbody>
            {sources.map((s) => (
              <tr key={s.url}>
                <td className={cx(td, "max-w-[240px]")}>
                  <div className="font-medium">{s.name}</div>
                  <div className="truncate text-[12px] text-faint">{s.url}</div>
                </td>
                <td className={cx(td, "whitespace-nowrap")}>{s.kind}</td>
                <td className={cx(td, "max-w-[130px]")}>{s.readFor}</td>
                <td className={cx(td, "whitespace-nowrap")}>{s.frequency}</td>
                <td className={cx(td, "whitespace-nowrap", s.status === "Failing" && "text-alert")}>{s.lastSuccess}</td>
                <td className={cx(td, "num text-right")}>{s.items.toLocaleString("en-IN")}</td>
                <td className={cx(td, "num text-right font-semibold")}>{s.signals}</td>
                <td className={cx(td, "num text-right")}>{s.pursued}</td>
                <td className={cx(td, "num text-right")}>{s.replies}</td>
                <td className={td}>
                  <Status tone={statusTone[s.status]}>{s.status}</Status>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
        <p className="mt-3 max-w-3xl text-[12px] text-faint">
          A source that fails five times in a row is paused and its owner is told. A source that cannot be fetched politely is marked manual only, and its text is pasted in by hand.
        </p>
      </Section>
    </>
  );
}
