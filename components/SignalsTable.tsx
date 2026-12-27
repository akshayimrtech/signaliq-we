"use client";

import Link from "next/link";
import { Fragment, useMemo, useState } from "react";
import { Confidence, Fit, Status, cx, field, td, th, type Tone } from "@/components/ui";
import { daysOld, longDate, signalTypes, signals, typeName, type SignalTypeKey, type Stage } from "@/lib/data";

const views = [
  { id: "all", label: "All signals" },
  { id: "india", label: "India: healthcare and manufacturing" },
  { id: "gcc", label: "GCC: FMCG" },
];

const stageTone: Record<Stage, Tone> = {
  New: "signal",
  Compatible: "ink",
  "Contact found": "ink",
  "Awaiting approval": "signal",
  Sent: "neutral",
  Replied: "verified",
  Held: "neutral",
};

const industries = ["All industries", ...Array.from(new Set(signals.map((s) => s.industry))).sort()];
const countries = ["All locations", ...Array.from(new Set(signals.map((s) => s.country))).sort()];

export function SignalsTable() {
  const [view, setView] = useState("all");
  const [types, setTypes] = useState<SignalTypeKey[]>([]);
  const [industry, setIndustry] = useState(industries[0]);
  const [country, setCountry] = useState(countries[0]);
  const [confidence, setConfidence] = useState("Any confidence");

  const rows = useMemo(
    () =>
      signals.filter((s) => {
        if (view === "india" && !(s.country === "India" && ["Healthcare", "Healthcare devices", "Manufacturing"].includes(s.industry))) return false;
        if (view === "gcc" && !(s.country === "UAE" && s.industry === "FMCG")) return false;
        if (types.length && !types.includes(s.type)) return false;
        if (industry !== industries[0] && s.industry !== industry) return false;
        if (country !== countries[0] && s.country !== country) return false;
        if (confidence !== "Any confidence" && s.confidence !== confidence) return false;
        return true;
      }),
    [view, types, industry, country, confidence],
  );

  const days = useMemo(() => Array.from(new Set(rows.map((r) => r.eventDate))), [rows]);
  const toggle = (key: SignalTypeKey) => setTypes((cur) => (cur.includes(key) ? cur.filter((k) => k !== key) : [...cur, key]));

  return (
    <>
      <div className="mb-5 flex flex-wrap gap-x-6 gap-y-1 border-b border-rule-strong" role="tablist" aria-label="Saved views">
        {views.map((v) => (
          <button
            key={v.id}
            type="button"
            role="tab"
            aria-selected={view === v.id}
            onClick={() => setView(v.id)}
            className={cx("-mb-px border-b-2 pb-2 text-[13px]", view === v.id ? "border-ink font-semibold" : "border-transparent text-muted hover:text-ink")}
          >
            {v.label}
          </button>
        ))}
      </div>

      <div className="mb-6 flex flex-wrap items-center gap-x-2 gap-y-2">
        {signalTypes.map((t) => {
          const on = types.includes(t.key);
          return (
            <button
              key={t.key}
              type="button"
              aria-pressed={on}
              onClick={() => toggle(t.key)}
              className={cx(
                "h-8 rounded-[3px] border px-2.5 text-[13px] transition-colors",
                on ? "border-ink bg-ink text-white" : "border-rule-strong hover:border-ink",
              )}
            >
              {t.name} <span className={cx("num ml-1", on ? "text-white/60" : "text-faint")}>{signals.filter((s) => s.type === t.key).length}</span>
            </button>
          );
        })}
        <span className="mx-1 hidden h-5 w-px bg-rule-strong lg:block" aria-hidden />
        <select aria-label="Industry" className={field} value={industry} onChange={(e) => setIndustry(e.target.value)}>
          {industries.map((i) => <option key={i}>{i}</option>)}
        </select>
        <select aria-label="Location" className={field} value={country} onChange={(e) => setCountry(e.target.value)}>
          {countries.map((c) => <option key={c}>{c}</option>)}
        </select>
        <select aria-label="Confidence" className={field} value={confidence} onChange={(e) => setConfidence(e.target.value)}>
          {["Any confidence", "High", "Medium", "Low"].map((c) => <option key={c}>{c}</option>)}
        </select>
        <span className="ml-auto text-[13px] text-muted">
          <span className="num font-semibold text-ink">{rows.length}</span> of {signals.length}
        </span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[900px] table-fixed border-collapse">
          <colgroup>
            <col />
            <col className="w-[140px]" />
            <col className="w-[140px]" />
            <col className="w-[100px]" />
            <col className="w-[104px]" />
            <col className="w-[150px]" />
            <col className="w-[104px]" />
          </colgroup>
          <thead>
            <tr>
              <th className={th}>Company and event</th>
              <th className={th}>Type</th>
              <th className={th}>Location</th>
              <th className={th}>Confidence</th>
              <th className={th}>Fit</th>
              <th className={th}>Stage</th>
              <th className={th}>Owner</th>
            </tr>
          </thead>
          <tbody>
            {days.map((day) => (
              <Fragment key={day}>
                <tr>
                  <th colSpan={7} scope="rowgroup" className="border-b border-rule bg-wash px-3 py-1.5 text-left text-[12px] font-semibold">
                    {longDate(day)}
                    <span className="ml-2 font-normal text-muted">{daysOld(day)} days ago</span>
                  </th>
                </tr>
                {rows.filter((r) => r.eventDate === day).map((s) => (
                  <tr key={s.id} className="group hover:bg-wash/60">
                    <td className={cx(td, "!pl-0")}>
                      <div className={cx("border-l-[3px] pl-3", daysOld(s.eventDate) <= 7 ? "border-signal" : "border-transparent")}>
                        <div className="text-[13px] font-semibold">{s.company}</div>
                        <Link href={`/signals/${s.id}`} className="font-serif text-[16.5px] leading-snug decoration-rule-strong underline-offset-4 group-hover:underline">
                          {s.headline}
                        </Link>
                        <div className="mt-0.5 text-[12px] text-faint">
                          {s.sources.length} {s.sources.length === 1 ? "source" : "sources"}, {s.industry}
                        </div>
                      </div>
                    </td>
                    <td className={cx(td, "max-w-[150px]")}>{typeName(s.type)}</td>
                    <td className={td}>{s.city}, {s.country}</td>
                    <td className={td}><Confidence level={s.confidence} /></td>
                    <td className={td}><Fit value={s.fit} /></td>
                    <td className={td}><Status tone={stageTone[s.stage]}>{s.stage}</Status></td>
                    <td className={cx(td, !s.owner && "text-faint")}>{s.owner ?? "Unassigned"}</td>
                  </tr>
                ))}
              </Fragment>
            ))}
            {rows.length === 0 && (
              <tr>
                <td colSpan={7} className="py-12 text-center text-[13px] text-muted">
                  No signals match these filters. Clear a filter, or fetch the sources again.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </>
  );
}
