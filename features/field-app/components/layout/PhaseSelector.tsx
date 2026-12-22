import { cn } from "../../lib/utils";
import type { Fase } from "../../types";

const PHASES: { id: Fase; label: string }[] = [
  { id: "pre", label: "PRE" },
  { id: "post", label: "POST" },
];

export function PhaseSelector({ phase, onChange }: { phase: Fase; onChange: (p: Fase) => void }) {
  return (
    <div className="flex rounded-md border border-white/22 bg-white/7 p-[3px]">
      {PHASES.map((p) => (
        <button
          key={p.id}
          type="button"
          onClick={() => onChange(p.id)}
          className={cn(
            "h-[42px] cursor-pointer rounded-md px-[22px] text-[13px] font-bold tracking-[.06em]",
            "max-[1340px]:h-10 max-[1340px]:px-4 max-[1040px]:px-[13px]",
            phase === p.id ? "bg-white text-accent" : "text-white/75",
          )}
        >
          {p.label}
        </button>
      ))}
    </div>
  );
}
