"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { cx } from "@/components/ui";

type Item = { label: string; href: string; count?: number; urgent?: boolean };

/* The navigation follows the work: find a company, reach it, win the project, run the system. */
const groups: { label?: string; items: Item[] }[] = [
  { items: [{ label: "Today", href: "/" }] },
  {
    label: "Find",
    items: [
      { label: "Signals", href: "/signals", count: 42 },
      { label: "Knowledge Centre", href: "/knowledge-centre" },
      { label: "Dossiers", href: "/dossiers" },
    ],
  },
  {
    label: "Reach",
    items: [
      { label: "Outreach", href: "/outreach", count: 6, urgent: true },
      { label: "Partners", href: "/partners" },
      { label: "Reactivation", href: "/reactivation" },
      { label: "Associations", href: "/associations" },
      { label: "Enquiries", href: "/enquiries", count: 2 },
    ],
  },
  {
    label: "Win",
    items: [
      { label: "Pipeline", href: "/pipeline" },
      { label: "Proposals", href: "/proposals", count: 2, urgent: true },
    ],
  },
  {
    label: "Run",
    items: [
      { label: "Scorecard", href: "/scorecard" },
      { label: "Learning Centre", href: "/learning" },
      { label: "Company Profile", href: "/company-profile" },
      { label: "Projects", href: "/projects" },
      { label: "Settings", href: "/settings" },
    ],
  },
];

function Wordmark() {
  /* A point and the ring it sends out. */
  return (
    <Link href="/" className="flex items-center gap-2">
      <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden>
        <rect width="20" height="20" fill="#0e1726" />
        <circle cx="7" cy="13" r="2.2" fill="#e8a33d" />
        <path d="M7 6.2a6.8 6.8 0 0 1 6.8 6.8" fill="none" stroke="#e8a33d" strokeWidth="1.6" />
        <path d="M7 2.6A10.4 10.4 0 0 1 17.4 13" fill="none" stroke="#ffffff" strokeWidth="1.6" opacity=".55" />
      </svg>
      <span className="font-serif text-[21px] leading-none font-semibold tracking-[-0.01em]">SignalIQ</span>
    </Link>
  );
}

export function Sidebar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`));

  return (
    <aside className="shrink-0 border-b border-rule-strong bg-wash lg:w-[212px] lg:border-r lg:border-b-0">
      <div className="lg:sticky lg:top-0 lg:flex lg:max-h-screen lg:min-h-screen lg:flex-col lg:overflow-y-auto">
        <div className="flex h-14 items-center justify-between px-5">
          <Wordmark />
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            className="text-[13px] font-medium underline decoration-rule-strong underline-offset-4 lg:hidden"
          >
            {open ? "Close" : "Menu"}
          </button>
        </div>

        <nav aria-label="Main" className={cx("px-2 pb-4 lg:block lg:flex-1", open ? "block" : "hidden")}>
          {groups.map((group, gi) => (
            <div key={gi} className={gi === 0 ? "" : "mt-4"}>
              {group.label && <div className="px-3 pb-1 text-[11.5px] text-faint">{group.label}</div>}
              <ul>
                {group.items.map((item) => {
                  const active = isActive(item.href);
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        onClick={() => setOpen(false)}
                        aria-current={active ? "page" : undefined}
                        className={cx(
                          "flex items-center justify-between border-l-[3px] py-[5px] pr-3 pl-[9px] text-[13.5px]",
                          active ? "border-signal bg-paper font-semibold text-ink" : "border-transparent text-ink/80 hover:bg-paper/70 hover:text-ink",
                        )}
                      >
                        {item.label}
                        {item.count !== undefined && (
                          <span className={cx("num text-[12px]", item.urgent ? "font-semibold text-signal-ink" : "font-normal text-faint")}>
                            {item.count}
                          </span>
                        )}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </nav>

        <div className={cx("border-t border-rule-strong px-5 py-3 lg:block", open ? "block" : "hidden")}>
          <div className="text-[13px] font-medium">Akshay Patil</div>
          <div className="text-[12px] text-muted">Introspective Market Research</div>
        </div>
      </div>
    </aside>
  );
}
