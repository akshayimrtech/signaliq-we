"use client";

import { usePathname } from "next/navigation";
import { Bell, ChevronRight, Search } from "lucide-react";
import { cx } from "@/components/ui";
import { locate, type GroupTone } from "@/lib/nav";

const dot: Record<GroupTone, string> = {
  brand: "bg-brand",
  sky: "bg-sky",
  verified: "bg-verified",
  ink: "bg-ink",
};

/* Where you are, a search, and the notice that these screens run on sample data. */
export function TopBar() {
  const pathname = usePathname();
  const { group, item } = locate(pathname);

  return (
    <div className="flex h-[60px] items-center gap-3 border-b border-rule px-4 md:px-8 xl:px-10">
      <div className="flex min-w-0 items-center gap-2 text-[13px]">
        <span className={cx("h-2 w-2 shrink-0 rounded-full", dot[group.tone])} aria-hidden />
        {group.label && (
          <>
            <span className="text-muted">{group.label}</span>
            <ChevronRight size={14} className="shrink-0 text-faint" aria-hidden />
          </>
        )}
        <span className="truncate font-semibold">{item.label}</span>
      </div>

      <div className="ml-auto flex items-center gap-2">
        <label className="relative hidden xl:block">
          <span className="sr-only">Search</span>
          <Search size={15} className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-faint" aria-hidden />
          <input
            type="search"
            placeholder="Search companies, signals, people"
            className="h-9 w-[280px] rounded-[10px] bg-wash pr-3 pl-9 text-[13px] transition-colors placeholder:text-faint hover:bg-canvas focus:bg-paper"
          />
        </label>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-signal-wash py-1 pr-3 pl-2.5 text-[12px] font-medium text-signal-ink" title="Every company, person and event on these screens is fictional.">
          <span className="h-1.5 w-1.5 rounded-full bg-signal" aria-hidden />
          <span>
            Sample data<span className="hidden md:inline">: everything shown is fictional</span>
          </span>
        </span>
        <button type="button" aria-label="Notifications, 3 unread" className="relative grid h-9 w-9 place-items-center rounded-[10px] text-muted transition-colors hover:bg-wash hover:text-ink">
          <Bell size={17} strokeWidth={1.8} aria-hidden />
          <span className="absolute top-2 right-2 h-2 w-2 rounded-full bg-alert ring-2 ring-paper" aria-hidden />
        </button>
      </div>
    </div>
  );
}
