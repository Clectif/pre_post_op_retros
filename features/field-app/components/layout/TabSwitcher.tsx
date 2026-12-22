import { cn } from "../../lib/utils";
import type { Tab } from "../../types";

const TABS: { id: Tab; label: string }[] = [
  { id: "inspeccion", label: "Inspección" },
  { id: "extraccion", label: "Extracción" },
];

/** Pestañas del encabezado: la activa lleva la barra naranja apoyada en la franja de la marca. */
export function TabSwitcher({ tab, onChange }: { tab: Tab; onChange: (t: Tab) => void }) {
  return (
    <div role="tablist" className="flex shrink-0 gap-0.5 self-stretch max-sm:flex-1">
      {TABS.map((t) => (
        <button
          key={t.id}
          type="button"
          role="tab"
          aria-selected={tab === t.id}
          onClick={() => onChange(t.id)}
          className={cn(
            "relative min-h-[52px] cursor-pointer px-4 text-[13px] font-bold tracking-[.1em] uppercase phone-h:min-h-11",
            "max-[1340px]:px-3 max-[1340px]:text-[12.5px] max-[1340px]:tracking-[.07em] max-sm:flex-1 max-sm:px-2",
            "after:absolute after:inset-x-3 after:bottom-0 after:h-1 after:rounded-t-[3px]",
            tab === t.id ? "text-white after:bg-naranja" : "text-white/70",
          )}
        >
          {t.label}
        </button>
      ))}
    </div>
  );
}
