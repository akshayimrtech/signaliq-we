"use client";

import { useState, type ReactNode } from "react";
import { cx } from "@/components/ui";

/* A segmented control: the chosen tab lifts off the track. Panels are passed as children, in order. */
export function Tabs({ labels, children, label }: { labels: { label: string; count?: number }[]; children: ReactNode[]; label: string }) {
  const [active, setActive] = useState(0);
  return (
    <div>
      <div role="tablist" aria-label={label} className="mb-5 inline-flex max-w-full flex-wrap gap-1 rounded-[14px] bg-wash p-1">
        {labels.map((t, i) => (
          <button
            key={t.label}
            type="button"
            role="tab"
            aria-selected={i === active}
            onClick={() => setActive(i)}
            className={cx(
              "inline-flex h-8 items-center gap-1.5 rounded-[10px] px-3 text-[13px] transition-colors duration-150",
              i === active ? "bg-paper font-semibold text-ink shadow-card" : "text-muted hover:text-ink",
            )}
          >
            {t.label}
            {t.count !== undefined && (
              <span className={cx("num rounded-full px-1.5 text-[11px] leading-[18px] font-semibold", i === active ? "bg-brand-wash text-brand-ink" : "bg-rule text-muted")}>
                {t.count}
              </span>
            )}
          </button>
        ))}
      </div>
      <div role="tabpanel">{children[active]}</div>
    </div>
  );
}
