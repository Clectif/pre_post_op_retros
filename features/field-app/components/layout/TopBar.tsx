import type { Fase, Operator, Session, SyncStatus, Tab } from "../../types";
import { PhaseSelector } from "./PhaseSelector";
import { Pill } from "./Pill";
import { SyncPill } from "./SyncPill";
import { TabSwitcher } from "./TabSwitcher";

interface TopBarProps {
  tab: Tab;
  onTabChange: (t: Tab) => void;
  phase: Fase;
  onPhaseChange: (p: Fase) => void;
  session: Session;
  /** Etiqueta del valor de contexto: la zona operativa o el frente de extracción. */
  contextLabel: string;
  contextValue: string;
  operator: Operator;
  syncStatus: SyncStatus;
  pending: number;
  onOpenSetup: () => void;
  onOpenDiagnostics: () => void;
}

export function TopBar(p: TopBarProps) {
  const subtitle = p.session.maq.chasis === "oruga" ? "Excavadora de orugas" : "Retroexcavadora de llantas";
  return (
    <header className="relative z-[6] shrink-0 bg-accent text-white">
      {/* faceta del manual de marca, igual que en trituración */}
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-10 -right-[60px] h-60 w-[520px] bg-[linear-gradient(160deg,rgba(255,255,255,.05),rgba(0,0,0,.12))] [clip-path:polygon(30%_0,100%_0,100%_100%,0_100%,52%_50%)]" />
      </div>

      {/* por debajo de lg no cabe en una fila: arriba pestañas y estado, abajo el contexto (se desplaza de lado si hace falta).
          Con el teléfono acostado no hay altura para dos filas: el contexto vuelve a la fila y se desplaza ahí. */}
      <div className="relative flex flex-wrap items-center justify-between gap-x-2.5 px-[18px] max-[1340px]:gap-x-2 max-[1340px]:px-3 lg:min-h-[66px]">
        <div className="flex shrink-0 items-center gap-3.5 max-sm:hidden lg:max-[1100px]:hidden phone-h:hidden">
          {/* eslint-disable-next-line @next/next/no-img-element -- SVG local, next/image no aporta */}
          <img src="/logo-ahv-blanco.svg" alt="Arenera Hato Viejo" className="block h-9 w-auto" />
          <span aria-hidden className="h-8 w-px bg-white/25 lg:max-[1240px]:hidden" />
          <div className="flex flex-col leading-none lg:max-[1240px]:hidden">
            <b className="font-title text-[21px] font-normal tracking-[.05em] uppercase">Campo</b>
            <span className="mt-[5px] text-[10px] tracking-[.16em] whitespace-nowrap text-white/60 uppercase max-[1480px]:hidden">{subtitle}</span>
          </div>
        </div>

        <TabSwitcher tab={p.tab} onChange={p.onTabChange} />

        <div className="flex flex-wrap items-center justify-center gap-2.5 max-[1340px]:flex-nowrap max-[1340px]:gap-2 max-lg:order-last max-lg:-mx-3 max-lg:w-[calc(100%+1.5rem)] max-lg:justify-start max-lg:overflow-x-auto max-lg:px-3 max-lg:pt-1 max-lg:pb-2.5 max-lg:[scrollbar-width:none] max-lg:*:shrink-0 phone-h:order-none phone-h:mx-0 phone-h:w-auto phone-h:min-w-0 phone-h:flex-1 phone-h:px-0.5 phone-h:py-1">
          {p.tab === "inspeccion" && <PhaseSelector phase={p.phase} onChange={p.onPhaseChange} />}
          <Pill label="Máquina" onClick={p.onOpenSetup} valueClassName="max-[1040px]:max-w-[82px]">
            {p.session.maq.nombre}
          </Pill>
          <Pill label="Turno" onClick={p.onOpenSetup}>
            {p.session.turno}
          </Pill>
          <Pill
            label={p.contextLabel}
            onClick={p.onOpenSetup}
            title={p.tab === "extraccion" ? p.session.titulo.nombre : undefined}
            valueClassName="max-[1040px]:max-w-[72px]"
          >
            {p.contextValue}
          </Pill>
        </div>

        <div className="flex items-center gap-2.5 max-[1340px]:gap-2">
          {/* en teléfono el nombre del operario cede su sitio: igual consta en el resumen al firmar */}
          <Pill label="Operario" className="max-sm:hidden phone-h:hidden" valueClassName="max-[1040px]:max-w-16 max-lg:max-w-32">
            {p.operator.nombre}
          </Pill>
          <SyncPill status={p.syncStatus} pending={p.pending} onClick={p.onOpenDiagnostics} />
        </div>
      </div>
      {/* franja de la marca */}
      <div aria-hidden className="relative h-1 bg-[linear-gradient(90deg,var(--color-naranja)_0_33.3%,var(--color-verde)_33.3%_66.6%,var(--color-cafe)_66.6%)]" />
    </header>
  );
}
