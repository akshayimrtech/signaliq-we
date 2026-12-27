"use client";

import { useState, type ReactNode } from "react";
import { cx } from "@/components/ui";

/* Text tabs: the active one is underlined in ink. Panels are passed as children, in order. */
export function Tabs({ labels, children, label }: { labels: { label: string; count?: number }[]; children: ReactNode[]; label: string }) {
  const [active, setActive] = useState(0);
  return (
    <div>
      <div role="tablist" aria-label={label} className="mb-5 flex flex-wrap gap-x-6 gap-y-1 border-b border-rule-strong">
        {labels.map((t, i) => (
          <button
            key={t.label}
            type="button"
            role="tab"
            aria-selected={i === active}
            onClick={() => setActive(i)}
            className={cx(
              "-mb-px border-b-2 pb-2 text-[13px]",
              i === active ? "border-ink font-semibold text-ink" : "border-transparent text-muted hover:text-ink",
            )}
          >
            {t.label}
            {t.count !== undefined && <span className="num ml-1.5 font-normal text-faint">{t.count}</span>}
          </button>
        ))}
      </div>
      <div role="tabpanel">{children[active]}</div>
    </div>
  );
}
