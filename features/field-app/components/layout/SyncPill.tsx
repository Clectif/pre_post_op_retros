import { cn } from "../../lib/utils";
import type { SyncStatus } from "../../types";

/** Sobre el azul del encabezado: lo normal es discreto y solo lo que pide atención lleva fondo. */
const CALM = "border-white/22 bg-white/7";
const STYLES: Record<SyncStatus, { dot: string; box: string }> = {
  ok: { dot: "bg-verde", box: CALM },
  saving: { dot: "bg-white motion-safe:animate-pulse", box: CALM },
  off: { dot: "bg-naranja", box: "border-naranja/70 bg-naranja/15" },
  local: { dot: "bg-white/50", box: CALM },
  cola: { dot: "bg-naranja", box: "border-naranja/70 bg-naranja/15" },
  err: { dot: "bg-white", box: "border-white/40 bg-bad" },
};

const LABELS: Record<Exclude<SyncStatus, "cola">, string> = {
  ok: "En nube",
  saving: "Guardando…",
  off: "Sin conexión",
  local: "Local",
  err: "Sin espacio local",
};

interface SyncPillProps {
  status: SyncStatus;
  pending: number;
  onClick: () => void;
}

/** Indicador de sincronización; al tocarlo abre el diagnóstico de la tablet. */
export function SyncPill({ status, pending, onClick }: SyncPillProps) {
  const s = STYLES[status];
  const label = status === "cola" ? `Pendientes: ${pending}` : LABELS[status];
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      title={label}
      className={cn(
        "flex min-h-[50px] cursor-pointer items-center gap-2 rounded-md border px-4 text-[13px] font-semibold whitespace-nowrap text-white tabular-nums",
        "max-[1340px]:min-h-[46px] max-[1340px]:min-w-[58px] max-[1340px]:justify-center max-[1340px]:px-3 max-[1340px]:text-[12.5px]",
        s.box,
      )}
    >
      <span className={cn("size-[9px] shrink-0 rounded-full", s.dot)} />
      {/* en teléfono solo el punto de color (y el número de pendientes, si los hay) */}
      {status === "cola" ? (
        <span>
          <span className="max-sm:hidden phone-h:hidden">Pendientes: </span>
          {pending}
        </span>
      ) : (
        <span className="max-sm:hidden phone-h:hidden">{label}</span>
      )}
    </button>
  );
}
