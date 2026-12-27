"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Ring, cx } from "@/components/ui";
import { today } from "@/lib/data";
import { groups, isActive, type GroupTone } from "@/lib/nav";

const iconOn: Record<GroupTone, string> = {
  brand: "text-brand",
  sky: "text-sky",
  verified: "text-verified",
  ink: "text-ink",
};

export function Wordmark() {
  /* A point and the rings it sends out. */
  return (
    <Link href="/" className="flex items-center gap-2.5">
      <span className="brand-grad grid h-8 w-8 place-items-center rounded-[10px] shadow-[inset_0_1px_0_rgb(255_255_255/0.3),0_6px_14px_-6px_rgb(106_77_244/0.8)]">
        <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden>
          <circle cx="5" cy="13" r="2.3" fill="#fff" />
          <path d="M5 6.6A6.4 6.4 0 0 1 11.4 13" fill="none" stroke="#fff" strokeWidth="1.9" strokeLinecap="round" />
          <path d="M5 2.2A10.8 10.8 0 0 1 15.8 13" fill="none" stroke="#fff" strokeWidth="1.9" strokeLinecap="round" opacity=".55" />
        </svg>
      </span>
      <span className="font-display text-[19px] leading-none font-semibold tracking-[-0.012em]">SignalIQ</span>
    </Link>
  );
}

export function Sidebar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const { done, quota } = today.prospects;

  return (
    <aside className="shrink-0 lg:w-[248px]">
      <div className="lg:sticky lg:top-0 lg:flex lg:h-screen lg:flex-col">
        <div className="flex h-[64px] shrink-0 items-center justify-between px-4 lg:px-5">
          <Wordmark />
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            className="grid h-9 w-9 place-items-center rounded-[10px] bg-paper shadow-card lg:hidden"
          >
            {open ? <X size={18} aria-hidden /> : <Menu size={18} aria-hidden />}
          </button>
        </div>

        <nav aria-label="Main" className={cx("px-3 pb-3 lg:block lg:min-h-0 lg:flex-1 lg:overflow-y-auto", open ? "block" : "hidden")}>
          {groups.map((group, gi) => (
            <div key={gi} className={gi === 0 ? "" : "mt-3.5"}>
              {group.label && <div className="px-2.5 pb-1 text-[11.5px] font-medium text-faint">{group.label}</div>}
              <ul className="grid gap-0.5">
                {group.items.map((item) => {
                  const active = isActive(pathname, item.href);
                  const Icon = item.icon;
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        onClick={() => setOpen(false)}
                        aria-current={active ? "page" : undefined}
                        className={cx(
                          "group flex h-[31px] items-center gap-2.5 rounded-[10px] px-2.5 text-[13.5px] transition-colors duration-150",
                          active ? "bg-paper font-semibold text-ink shadow-card" : "text-ink/75 hover:bg-paper/70 hover:text-ink",
                        )}
                      >
                        <Icon
                          size={16}
                          strokeWidth={active ? 2.1 : 1.8}
                          aria-hidden
                          className={cx("shrink-0 transition-colors", active ? iconOn[group.tone] : "text-faint group-hover:text-muted")}
                        />
                        <span className="flex-1 truncate">{item.label}</span>
                        {item.count !== undefined && (
                          <span
                            className={cx(
                              "num rounded-full px-1.5 text-[11px] leading-[18px] font-semibold",
                              item.urgent ? "bg-signal-wash text-signal-ink" : "text-faint",
                            )}
                          >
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

        <div className={cx("shrink-0 px-3 pt-1 pb-3 lg:block", open ? "block" : "hidden")}>
          <Link href="/scorecard" className="flex items-center gap-3 rounded-2xl bg-paper p-3 shadow-card transition-shadow duration-150 hover:shadow-lift">
            <Ring value={done} max={quota} size={42} width={4.5} tone="brand" label={`${done} of ${quota} prospects worked today`}>
              <span className="num text-[11px] font-semibold">{Math.round((done / quota) * 100)}%</span>
            </Ring>
            <span className="min-w-0">
              <span className="block text-[12.5px] leading-tight font-semibold">Today&rsquo;s target</span>
              <span className="num block text-[12px] text-muted">
                {done} of {quota} prospects
              </span>
            </span>
          </Link>
          <div className="mt-2 flex items-center gap-2.5 px-2 py-2">
            <span className="brand-grad grid h-8 w-8 shrink-0 place-items-center rounded-full text-[11.5px] font-semibold text-white">AP</span>
            <span className="min-w-0">
              <span className="block truncate text-[13px] leading-tight font-semibold">Akshay Patil</span>
              <span className="block truncate text-[12px] text-muted">Introspective Market Research</span>
            </span>
          </div>
        </div>
      </div>
    </aside>
  );
}
