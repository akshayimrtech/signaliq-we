import { AddSource } from "@/components/AddSource";
import { Meter, PageHeader, Section, Stat, Status, Table, cx, td, th, type Tone } from "@/components/ui";
import { sources, type SourceRow } from "@/lib/data";

const statusTone: Record<SourceRow["status"], Tone> = {
  Active: "verified",
  Paused: "neutral",
  Failing: "alert",
  "Manual only": "signal",
};

const todayCounts: { n: string; label: string; note: string; tone: Tone }[] = [
  { n: "55", label: "Sources", note: "46 active", tone: "brand" },
  { n: "318", label: "Items fetched today", note: "Read and filtered", tone: "sky" },
  { n: "14", label: "Signals created today", note: "Matched a signal type", tone: "verified" },
  { n: "9", label: "Duplicates merged today", note: "Kept as extra sources", tone: "neutral" },
];

export default function KnowledgeCentre() {
  const peak = Math.max(...sources.map((s) => s.signals), 1);
  return (
    <>
      <PageHeader
        title="Knowledge Centre"
        lead="Every signal is read from a source listed here. Paste a link, check what it would produce, and save it."
      />

      <AddSource />

      <ul className="my-5 grid grid-cols-2 gap-3 lg:grid-cols-4">
        {todayCounts.map((c) => (
          <li key={c.label}>
            <Stat flat tone={c.tone} label={c.label} value={c.n} note={c.note} />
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
              <th className={cx(th, "w-32")}>Signals</th>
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
                <td className={cx(td, "whitespace-nowrap", s.status === "Failing" && "font-medium text-alert-ink")}>{s.lastSuccess}</td>
                <td className={cx(td, "num text-right")}>{s.items.toLocaleString("en-IN")}</td>
                <td className={td}>
                  <span className="flex items-center gap-2">
                    <span className="num w-6 shrink-0 text-right font-semibold">{s.signals}</span>
                    <Meter value={s.signals} max={peak} tone={s.status === "Failing" ? "alert" : "brand"} />
                  </span>
                </td>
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
