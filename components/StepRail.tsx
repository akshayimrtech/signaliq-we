import { cx } from "@/components/ui";
import type { Stage } from "@/lib/data";

const steps = ["Types", "Signal", "Filters", "Compatibility", "Find email", "Verify", "Draft", "Approval", "Send"];

/* The step a signal is waiting at, by stage. 10 means every step is done. */
const currentStep: Record<Stage, number> = {
  New: 4,
  Held: 4,
  Compatible: 5,
  "Contact found": 7,
  "Awaiting approval": 8,
  Sent: 10,
  Replied: 10,
};

/* Nine steps on one line. Done is teal, the waiting step is amber, the rest are open. */
export function StepRail({ stage }: { stage: Stage }) {
  const current = currentStep[stage];
  return (
    <ol className="mb-8 flex overflow-x-auto border-y border-rule-strong" aria-label="Steps for this signal">
      {steps.map((label, i) => {
        const n = i + 1;
        const done = n < current;
        const now = n === current;
        return (
          <li
            key={label}
            aria-current={now ? "step" : undefined}
            className={cx("flex shrink-0 grow items-center gap-2 px-3 py-2 text-[13px] whitespace-nowrap", now && "bg-signal-wash")}
          >
            <span className={cx("h-[7px] w-[7px] shrink-0", done ? "bg-verified" : now ? "bg-signal" : "border border-rule-strong")} aria-hidden />
            <span className="num text-faint">{n}</span>
            <span className={cx(now ? "font-semibold" : done ? "" : "text-faint")}>{label}</span>
          </li>
        );
      })}
    </ol>
  );
}
