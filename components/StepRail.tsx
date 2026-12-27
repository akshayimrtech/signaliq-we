import { Check } from "lucide-react";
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

/* Nine steps on one line. Done is a green tick, the waiting step is violet, the rest are open. */
export function StepRail({ stage }: { stage: Stage }) {
  const current = currentStep[stage];
  return (
    <ol className="mb-7 flex overflow-x-auto rounded-[16px] bg-wash p-1.5" aria-label="Steps for this signal">
      {steps.map((label, i) => {
        const n = i + 1;
        const done = n < current;
        const now = n === current;
        return (
          <li
            key={label}
            aria-current={now ? "step" : undefined}
            className={cx(
              "flex shrink-0 grow items-center gap-2 rounded-[11px] px-2.5 py-2 text-[12.5px] whitespace-nowrap",
              now && "bg-paper font-semibold shadow-card",
            )}
          >
            <span
              aria-hidden
              className={cx(
                "num grid h-5 w-5 shrink-0 place-items-center rounded-full text-[10.5px] font-semibold",
                done ? "bg-verified text-white" : now ? "brand-grad text-white" : "bg-rule text-muted",
              )}
            >
              {done ? <Check size={12} strokeWidth={3} /> : n}
            </span>
            <span className={cx(!done && !now && "text-faint")}>{label}</span>
          </li>
        );
      })}
    </ol>
  );
}
