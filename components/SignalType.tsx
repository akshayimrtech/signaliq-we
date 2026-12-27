import { Factory, Handshake, Merge, Rocket, Sprout, type LucideIcon } from "lucide-react";
import { cx } from "@/components/ui";
import { typeName, type SignalTypeKey } from "@/lib/data";

/* Each kind of signal keeps one icon and one colour wherever it appears. */
export const typeLook: Record<SignalTypeKey, { icon: LucideIcon; text: string; wash: string }> = {
  ma: { icon: Merge, text: "text-brand", wash: "bg-brand-wash" },
  partnership: { icon: Handshake, text: "text-sky", wash: "bg-sky-wash" },
  launch: { icon: Rocket, text: "text-pink", wash: "bg-pink-wash" },
  expansion: { icon: Factory, text: "text-verified", wash: "bg-verified-wash" },
  startup: { icon: Sprout, text: "text-signal-ink", wash: "bg-signal-wash" },
};

export function TypeChip({ type, className }: { type: SignalTypeKey; className?: string }) {
  const { icon: Icon, text } = typeLook[type];
  return (
    <span
      className={cx(
        "inline-flex items-center gap-1.5 rounded-md bg-paper py-[2px] pr-2 pl-1.5 text-[12px] font-medium whitespace-nowrap text-ink/80 ring-1 ring-rule ring-inset",
        className,
      )}
    >
      <Icon size={13} strokeWidth={2} className={text} aria-hidden />
      {typeName(type)}
    </span>
  );
}
