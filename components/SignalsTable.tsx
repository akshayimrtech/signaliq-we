"use client";

import Link from "next/link";
import { Fragment, useMemo, useState } from "react";
import { SearchX } from "lucide-react";
import { Confidence, Fit, Mono, Status, cx, field, th, type Tone } from "@/components/ui";
import { typeLook } from "@/components/SignalType";
import { daysOld, longDate, signalTypes, signals, typeName, type SignalTypeKey, type Stage } from "@/lib/data";

const views = [
  { id: "all", label: "All signals" },
  { id: "india", label: "India: healthcare and manufacturing" },
  { id: "gcc", label: "GCC: FMCG" },
];

const stageTone: Record<Stage, Tone> = {
  New: "brand",
  Compatible: "sky",
  "Contact found": "sky",
  "Awaiting approval": "signal",
  Sent: "neutral",
  Replied: "verified",
  Held: "neutral",
};

const industries = ["All industries", ...Array.from(new Set(signals.map((s) => s.industry))).sort()];
const countries = ["All locations", ...Array.from(new Set(signals.map((s) => s.country))).sort()];

const cell = "px-3 py-3 align-middle text-[13px] transition-colors duration-150 group-hover:bg-wash first:rounded-l-[14px] first:pl-3 last:rounded-r-[14px]";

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
  const clear = () => {
    setView("all");
    setTypes([]);
    setIndustry(industries[0]);
    setCountry(countries[0]);
    setConfidence("Any confidence");
  };

  const empty = (
    <div className="py-14 text-center">
      <span className="mx-auto mb-3 grid h-11 w-11 place-items-center rounded-2xl bg-wash text-muted">
        <SearchX size={20} aria-hidden />
      </span>
      <p className="text-[14px] font-semibold">No signals match these filters</p>
      <p className="mt-0.5 text-[13px] text-muted">Remove a filter to see more.</p>
      <button type="button" onClick={clear} className="btn-secondary mt-4 h-9 rounded-[10px] px-3.5 text-[13px] font-medium">
        Clear all filters
      </button>
    </div>
  );

  return (
    <>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex max-w-full flex-wrap gap-1 rounded-[14px] bg-wash p-1" role="tablist" aria-label="Saved views">
          {views.map((v) => (
            <button
              key={v.id}
              type="button"
              role="tab"
              aria-selected={view === v.id}
              onClick={() => setView(v.id)}
              className={cx(
                "h-8 rounded-[10px] px-3 text-[13px] transition-colors duration-150",
                view === v.id ? "bg-paper font-semibold text-ink shadow-card" : "text-muted hover:text-ink",
              )}
            >
              {v.label}
            </button>
          ))}
        </div>
        <span className="text-[13px] text-muted">
          Showing <span className="num font-semibold text-ink">{rows.length}</span> of {signals.length}
        </span>
      </div>

      <div className="mb-5 flex flex-wrap items-center gap-2">
        {signalTypes.map((t) => {
          const on = types.includes(t.key);
          const { icon: Icon, text, wash } = typeLook[t.key];
          return (
            <button
              key={t.key}
              type="button"
              aria-pressed={on}
              onClick={() => toggle(t.key)}
              className={cx(
                "inline-flex h-9 items-center gap-1.5 rounded-full pr-2.5 pl-2.5 text-[13px] ring-1 transition-colors duration-150 ring-inset",
                on ? cx(wash, "font-semibold text-ink ring-transparent") : "bg-paper text-ink/80 ring-rule-strong hover:bg-wash",
              )}
            >
              <Icon size={14} strokeWidth={2} className={text} aria-hidden />
              {t.name}
              <span className={cx("num text-[12px]", on ? "text-ink/60" : "text-faint")}>{signals.filter((s) => s.type === t.key).length}</span>
            </button>
          );
        })}
      </div>

      <div className="mb-3 flex flex-wrap items-center gap-2">
        <select aria-label="Industry" className={field} value={industry} onChange={(e) => setIndustry(e.target.value)}>
          {industries.map((i) => <option key={i}>{i}</option>)}
        </select>
        <select aria-label="Location" className={field} value={country} onChange={(e) => setCountry(e.target.value)}>
          {countries.map((c) => <option key={c}>{c}</option>)}
        </select>
        <select aria-label="Confidence" className={field} value={confidence} onChange={(e) => setConfidence(e.target.value)}>
          {["Any confidence", "High", "Medium", "Low"].map((c) => <option key={c}>{c}</option>)}
        </select>
      </div>

      {/* Below a laptop width the list is cards; a seven-column table does not fit a phone. */}
      <div className="lg:hidden">
        {days.map((day) => (
          <section key={day} className="mt-5 first:mt-2">
            <h3 className="mb-2 flex items-center gap-2 text-[12.5px] font-semibold">
              {daysOld(day) <= 7 && <span className="live-dot text-brand" aria-hidden />}
              {longDate(day)}
              <span className="font-normal text-faint">{daysOld(day)} days ago</span>
            </h3>
            <ul className="grid gap-2.5">
              {rows.filter((r) => r.eventDate === day).map((s) => {
                const { icon: Icon, text } = typeLook[s.type];
                return (
                  <li key={s.id} className="relative rounded-2xl bg-wash p-4">
                    <div className="flex gap-3">
                      <Mono name={s.company} size={38} />
                      <div className="min-w-0 flex-1">
                        <div className="text-[12.5px] text-muted">
                          <span className="font-semibold text-ink">{s.company}</span>
                          <span className="ml-2">{s.industry}</span>
                        </div>
                        <Link href={`/signals/${s.id}`} className="mt-0.5 block text-[14.5px] leading-snug font-medium tracking-[-0.005em] after:absolute after:inset-0 after:rounded-2xl">
                          {s.headline}
                        </Link>
                      </div>
                      <Fit value={s.fit} />
                    </div>
                    <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-2 text-[12.5px] text-muted">
                      <span className="inline-flex items-center gap-1.5 text-ink/80">
                        <Icon size={14} strokeWidth={2} className={text} aria-hidden />
                        {typeName(s.type)}
                      </span>
                      <span>
                        {s.city}, {s.country}
                      </span>
                      <Confidence level={s.confidence} />
                      <Status tone={stageTone[s.stage]}>{s.stage}</Status>
                    </div>
                  </li>
                );
              })}
            </ul>
          </section>
        ))}
        {rows.length === 0 && empty}
      </div>

      <div className="hidden overflow-x-auto lg:block">
        <table className="w-full min-w-[960px] table-fixed border-separate border-spacing-0">
          <colgroup>
            <col />
            <col className="w-[176px]" />
            <col className="w-[132px]" />
            <col className="w-[104px]" />
            <col className="w-[64px]" />
            <col className="w-[156px]" />
            <col className="w-[140px]" />
          </colgroup>
          <thead>
            <tr>
              <th className={cx(th, "first:pl-3")}>Company and event</th>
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
                  <th colSpan={7} scope="rowgroup" className="pt-4 pb-1.5 pl-3 text-left">
                    <span className="inline-flex items-center gap-2 text-[12.5px] font-semibold">
                      {daysOld(day) <= 7 && <span className="live-dot text-brand" aria-hidden />}
                      {longDate(day)}
                      <span className="font-normal text-faint">{daysOld(day)} days ago</span>
                    </span>
                  </th>
                </tr>
                {rows.filter((r) => r.eventDate === day).map((s) => {
                  const { icon: Icon, text } = typeLook[s.type];
                  return (
                    <tr key={s.id} className="group relative">
                      <td className={cell}>
                        <div className="flex items-center gap-3">
                          <Mono name={s.company} size={38} />
                          <div className="min-w-0">
                            <div className="text-[12.5px] text-muted">
                              <span className="font-semibold text-ink">{s.company}</span>
                              <span className="ml-2">{s.industry}</span>
                            </div>
                            <Link href={`/signals/${s.id}`} className="block text-[14.5px] leading-snug font-medium tracking-[-0.005em] after:absolute after:inset-0">
                              {s.headline}
                            </Link>
                          </div>
                        </div>
                      </td>
                      <td className={cell}>
                        <span className="flex items-start gap-1.5 leading-snug">
                          <Icon size={14} strokeWidth={2} className={cx("mt-[2px] shrink-0", text)} aria-hidden />
                          {typeName(s.type)}
                        </span>
                      </td>
                      <td className={cx(cell, "text-muted")}>
                        {s.city}, {s.country}
                      </td>
                      <td className={cell}>
                        <Confidence level={s.confidence} />
                      </td>
                      <td className={cell}>
                        <Fit value={s.fit} />
                      </td>
                      <td className={cell}>
                        <Status tone={stageTone[s.stage]}>{s.stage}</Status>
                      </td>
                      <td className={cell}>
                        {s.owner ? (
                          <span className="flex items-center gap-2">
                            <Mono name={s.owner} size={24} round />
                            <span className="truncate">{s.owner}</span>
                          </span>
                        ) : (
                          <span className="flex items-center gap-2 text-faint">
                            <span className="h-6 w-6 shrink-0 rounded-full border border-dashed border-rule-strong" aria-hidden />
                            Unassigned
                          </span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </Fragment>
            ))}
            {rows.length === 0 && (
              <tr>
                <td colSpan={7}>{empty}</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </>
  );
}
