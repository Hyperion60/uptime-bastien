import { useEffect, useState } from "react";
import { RACK_U } from "../data";
import { euro, ram, remain, wattsLabel } from "../format";
import {
  backupNow,
  burnIn,
  installHyper,
  installMirror,
  powerServer,
  renameServer,
  replaceDisk,
  resetBreaker,
  sellServer,
} from "../logic";
import { act, useGame } from "../store";
import type { Save, Server } from "../types";
import { Button, Kicker, Meter, Panel, cn } from "../ui";
import { ForwardBox, NetEditor } from "../widgets";

type FaceRow =
  | { kind: "server"; u: number; span: number; srv: Server }
  | { kind: "router"; u: number }
  | { kind: "empty"; u: number };

function face(save: Save): FaceRow[] {
  const skip = new Set<number>();
  const rows: FaceRow[] = [];
  const placed = save.servers
    .filter((srv) => srv.uStart)
    .map((srv) => ({ srv, u: srv.uStart as number }))
    .sort((a, b) => a.u - b.u);
  const at = new Map<number, FaceRow>();
  for (const { srv, u } of placed) {
    at.set(u, { kind: "server", u, span: srv.u, srv });
    for (let i = 1; i < srv.u; i++) skip.add(u + i);
  }
  if (save.router.racked && save.router.uStart) {
    at.set(save.router.uStart, { kind: "router", u: save.router.uStart });
  }
  for (let u = 1; u <= RACK_U; u++) {
    if (skip.has(u)) continue;
    rows.push(at.get(u) ?? { kind: "empty", u });
  }
  return rows;
}

export function Room() {
  const save = useGame((s) => s.save);
  const [id, setId] = useState<string | null>(null);
  useEffect(() => {
    if (id && !save.servers.some((sv) => sv.id === id)) setId(null);
  }, [id, save.servers]);

  return (
    <div className="grid items-start gap-3 lg:grid-cols-[18rem_minmax(0,1fr)]">
      <div className="border border-line bg-surface">
        <div className="flex items-center justify-between border-b border-line px-3 py-2">
          <Kicker>Étagère {RACK_U}U</Kicker>
          <span className="font-mono text-xs text-muted">{wattsLabel(save.env.watts)}</span>
        </div>
        <ul>
          {face(save).map((row) => {
            if (row.kind === "empty") {
              return (
                <li key={row.u} className="border-b border-line px-3 py-2 font-mono text-xs text-muted">
                  U{row.u}
                </li>
              );
            }
            if (row.kind === "router") {
              const on = save.router.powered && !save.breakerTripped;
              return (
                <li key="router" className="flex items-center gap-2 border-b border-line px-3 py-2">
                  <span className={cn("size-2 shrink-0 rounded-full", on ? "bg-ok" : "bg-raised")} />
                  <span className="text-sm">Routeur</span>
                  <span className="font-mono text-xs text-muted">U{row.u}</span>
                </li>
              );
            }
            const srv = row.srv;
            const on = srv.powered && !srv.diskDead && !save.breakerTripped;
            return (
              <li key={srv.id} className="border-b border-line">
                <button
                  type="button"
                  onClick={() => setId(srv.id)}
                  className={cn("flex w-full items-start gap-2 px-3 py-2 text-left", id === srv.id ? "bg-raised" : "hover:bg-bg")}
                  style={{ minHeight: `${row.span * 2.25}rem` }}
                >
                  <span className={cn("mt-1.5 size-2 shrink-0 rounded-full", on ? "bg-ok" : srv.diskDead ? "bg-danger" : "bg-raised")} />
                  <span className="min-w-0">
                    <span className="block truncate text-sm">{srv.name}</span>
                    <span className="font-mono text-xs text-muted">
                      U{row.u} · {srv.cpu}c · {ram(srv.ramMb)}
                      {srv.hypervisor ? " · HV" : ""}
                    </span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
        <div className="p-3">
          <div className="mb-2 flex items-center justify-between">
            <p className="text-sm">Disjoncteur 16 A</p>
            <span className={cn("font-mono text-xs", save.breakerTripped ? "text-danger" : "text-ok")}>
              {save.breakerTripped ? "ouvert" : "fermé"}
            </span>
          </div>
          <Meter value={save.env.watts} max={3500} tone={save.breakerTripped || save.env.watts > 2800 ? "danger" : "amber"} />
          <p className="mt-2 text-sm text-muted">{save.env.indoor.toFixed(1)} °C dans le garage.</p>
          {save.breakerTripped ? (
            <Button className="mt-2" variant="primary" onClick={() => act((s) => resetBreaker(s))}>
              Réarmer
            </Button>
          ) : null}
        </div>
      </div>
      <div>{id ? <Detail key={id} id={id} /> : <Panel title="Salle"><p className="text-sm text-muted">Choisis une machine sur l'étagère.</p></Panel>}</div>
    </div>
  );
}

function Detail({ id }: { id: string }) {
  const save = useGame((s) => s.save);
  const srv = save.servers.find((sv) => sv.id === id);
  const [name, setName] = useState(srv?.name ?? "");
  if (!srv) return null;
  const installing = srv.hyperReadyAt && srv.hyperReadyAt > save.minute;
  return (
    <div className="space-y-4">
      <Panel
        title={srv.name}
        aside={<span className="font-mono text-xs text-muted">{srv.condition === "used" ? "occasion" : srv.condition === "refurb" ? "reconditionné" : "neuf"}</span>}
      >
        <p className="text-sm text-muted">
          {srv.cpu} cœurs · {ram(srv.ramMb)} · {srv.diskGb} Go {srv.diskKind === "ssd-consumer" ? "SSD grand public" : srv.diskKind === "ssd-enterprise" ? "SSD entreprise" : "HDD"} · {srv.watts} W · {srv.u}U
        </p>
        <div className="mt-3">
          <div className="mb-1 flex justify-between text-xs text-muted">
            <span>Usure disque</span>
            <span className="font-mono">{Math.round(srv.wear * 100)} %</span>
          </div>
          <Meter value={srv.wear} max={1} tone={srv.wear > 0.72 ? "danger" : "amber"} />
        </div>
        {srv.powered && save.env.throttle < 1 ? <p className="mt-2 text-sm text-amber">Bridée par la chaleur. Moins de marge CPU.</p> : null}
        {srv.diskDead ? <p className="mt-2 text-sm text-danger">Disque mort.</p> : null}
        {srv.mirror ? <p className="mt-2 text-sm text-ok">Miroir armé.</p> : null}
        {srv.backedUp ? <p className="mt-2 text-sm text-ok">Sauvegarde à jour.</p> : null}
        {srv.warrantyDays > 0 ? <p className="mt-2 text-sm text-muted">Garantie {srv.warrantyDays} j.</p> : null}
        <div className="mt-3 flex flex-wrap gap-2">
          <Button variant={srv.powered ? "danger" : "primary"} onClick={() => act((s) => powerServer(s, srv.id, !srv.powered))}>
            {srv.powered ? "Éteindre" : "Allumer"}
          </Button>
          {!srv.hypervisor ? (
            <Button onClick={() => act((s) => installHyper(s, srv.id))} disabled={!!installing}>
              {installing ? `Hyperviseur · ${remain(save.minute, srv.hyperReadyAt!)}` : "Installer l'hyperviseur"}
            </Button>
          ) : (
            <span className="inline-flex min-h-11 items-center text-sm text-ok">Hyperviseur en place</span>
          )}
          <Button onClick={() => act((s) => replaceDisk(s, srv.id))}>Changer le disque</Button>
          <Button onClick={() => act((s) => installMirror(s, srv.id))}>Miroir</Button>
          <Button onClick={() => act((s) => burnIn(s, srv.id))}>Burn-in</Button>
          <Button onClick={() => act((s) => backupNow(s, srv.id))}>Sauvegarder</Button>
          <Button variant="danger" onClick={() => act((s) => sellServer(s, srv.id))}>
            Revendre {euro(srv.sellCents)}
          </Button>
        </div>
        <form
          className="mt-3 flex gap-2"
          onSubmit={(e) => {
            e.preventDefault();
            act((s) => renameServer(s, srv.id, name));
          }}
        >
          <input className="min-h-11 flex-1 border border-line bg-bg px-3 font-mono text-sm" value={name} onChange={(e) => setName(e.target.value)} />
          <Button type="submit">Renommer</Button>
        </form>
      </Panel>
      <Panel title="Réseau de l'hôte">
        <p className="mb-3 text-sm text-muted">Adresse fixe, passerelle, route. Le port 22 sert à le joindre depuis dehors.</p>
        <NetEditor kind="host" id={srv.id} needsV4={false} />
        <div className="mt-4">
          <Kicker>Entrée</Kicker>
          <div className="mt-2">
            <ForwardBox destIp={srv.ip} destPort={srv.servicePort} />
          </div>
        </div>
      </Panel>
    </div>
  );
}
