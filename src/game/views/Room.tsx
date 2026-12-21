import { useEffect, useState } from "react";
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
import { useFocus } from "../scene/focus";
import { act, useGame } from "../store";
import { Button, Kicker, Meter, Panel, cn } from "../ui";
import { ForwardBox, NetEditor } from "../widgets";

export function Room() {
  const save = useGame((s) => s.save);
  const id = useFocus((s) => s.id);
  const pick = useFocus((s) => s.pick);
  useEffect(() => {
    if (id && !save.servers.some((sv) => sv.id === id)) pick(null);
  }, [id, pick, save.servers]);

  return (
    <div className="pointer-events-none absolute inset-0">
      <div className={cn("pointer-events-auto absolute bottom-3 left-3 w-64 border border-line bg-surface/92 p-3 backdrop-blur-sm", id && "max-md:hidden")}>
        <div className="mb-2 flex items-center justify-between">
          <Kicker>/power</Kicker>
          <span className="font-mono text-xs text-muted">{wattsLabel(save.env.watts)}</span>
        </div>
        <Meter value={save.env.watts} max={3500} tone={save.breakerTripped || save.env.watts > 2800 ? "danger" : "amber"} />
        <p className="mt-2 font-mono text-xs text-muted">
          {save.env.indoor.toFixed(1)} °C · disjoncteur {save.breakerTripped ? "ouvert" : "fermé"}
        </p>
        {save.breakerTripped ? (
          <Button className="mt-2" variant="primary" onClick={() => act((s) => resetBreaker(s))}>
            Réarmer
          </Button>
        ) : (
          <p className="mt-2 text-xs text-muted">Glisse pour tourner autour du garage. Clique une machine.</p>
        )}
      </div>
      {id ? (
        <aside className="pointer-events-auto absolute inset-x-2 bottom-2 max-h-[58%] overflow-y-auto border border-line bg-surface/95 p-2 backdrop-blur-md md:inset-x-auto md:bottom-auto md:right-3 md:top-3 md:max-h-[calc(100%-1.5rem)] md:w-[26rem]">
          <div className="mb-2 flex justify-end">
            <Button onClick={() => pick(null)}>Fermer</Button>
          </div>
          <Detail key={id} id={id} />
        </aside>
      ) : null}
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
