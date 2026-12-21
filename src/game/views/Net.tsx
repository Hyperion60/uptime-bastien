import { useState } from "react";
import { BOX_IP } from "../data";
import { euro, remain } from "../format";
import {
  activateLine,
  bridgeBox,
  hasTalent,
  markTested,
  patchRouter,
  probeHost,
  probeVm,
  rebootBox,
  setIpv6,
  setLineRole,
  setRouted,
  shiftForwards,
} from "../logic";
import { act, useGame } from "../store";
import { Button, Kicker, Panel, ProbeCard, field } from "../ui";
import { NetEditor } from "../widgets";
import type { Line } from "../types";

export function Net() {
  const save = useGame((s) => s.save);
  const [target, setTarget] = useState<string>(save.vms[0] ? `vm:${save.vms[0].id}` : save.servers[0] ? `host:${save.servers[0].id}` : "");
  const [ran, setRan] = useState(false);
  const probe = target.startsWith("vm:")
    ? probeVm(save, target.slice(3))
    : target.startsWith("host:")
      ? probeHost(save, target.slice(5))
      : null;

  return (
    <div className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
      <div className="space-y-4">
        <Panel title="Box du salon" aside={<span className="font-mono text-xs text-muted">{BOX_IP}</span>}>
          <p className="text-sm text-muted">
            Une IPv4, du NAT, pas de SLA. Le port 25 ne sort pas. L'upload est partagé avec la maison.
            {save.boxBridged ? " Elle est en pont : son NAT est coupé." : ""}
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            <Button onClick={() => act((s) => setIpv6(s, !s.boxIpv6))}>{save.boxIpv6 ? "Couper IPv6" : "Activer IPv6"}</Button>
            <Button onClick={() => act((s) => rebootBox(s))}>
              {save.rebootReadyAt && save.rebootReadyAt > save.minute ? `Redémarre · ${remain(save.minute, save.rebootReadyAt)}` : "Redémarrer la box"}
            </Button>
            <Button variant={save.boxBridged ? "primary" : "ghost"} onClick={() => act((s) => bridgeBox(s, !s.boxBridged))}>
              {save.boxBridged ? "Rendre le NAT à la box" : "Passer la box en pont"}
            </Button>
          </div>
          {save.lines
            .filter((l) => l.status === "active" && l.downUntil > save.minute)
            .map((l) => (
              <p key={l.id} className="mt-2 text-sm text-danger">
                {l.name} coupée · encore {remain(save.minute, l.downUntil)}
              </p>
            ))}
        </Panel>

        <Panel title="Lignes">
          <ul className="space-y-3">
            {save.lines.map((line) => (
              <LineCard key={line.id} line={line} />
            ))}
          </ul>
          {save.lines.length < 2 ? (
            <p className="mt-3 text-sm text-muted">Une seconde sortie s'achète à la boutique : autre FTTH, fibre pro, ou tunnel.</p>
          ) : null}
        </Panel>

        <Panel title="Routeur">
          {!save.router.racked ? (
            <p className="text-sm text-muted">Pas de routeur en rack. Acheté, il ne route rien tant qu'il n'est pas posé et câblé.</p>
          ) : (
            <div className="space-y-2 text-sm">
              <div className="flex flex-wrap gap-2">
                <Button onClick={() => act((s) => patchRouter(s, { powered: !s.router.powered }))}>
                  {save.router.powered ? "Éteindre" : "Allumer"}
                </Button>
                <Button onClick={() => act((s) => patchRouter(s, { lan: !s.router.lan }))}>
                  LAN {save.router.lan ? "branché" : "à brancher"}
                </Button>
                <Button onClick={() => act((s) => patchRouter(s, { nat: !s.router.nat }))}>
                  NAT {save.router.nat ? "actif" : "inactif"}
                </Button>
              </div>
              <Kicker>WAN</Kicker>
              <div className="flex flex-wrap gap-2">
                {save.lines.map((l) => (
                  <Button key={l.id} variant={save.router.wan.includes(l.id) ? "primary" : "ghost"} onClick={() => act((s) => patchRouter(s, { wanId: l.id }))}>
                    {l.name}
                  </Button>
                ))}
              </div>
              <p className="text-muted">En mode pont, seules les lignes cochées ici ressortent.</p>
            </div>
          )}
        </Panel>
      </div>

      <div className="space-y-4">
        <Panel title="Test depuis Internet">
          <div className="mb-3 flex flex-col gap-2 sm:flex-row">
            <select className={field} value={target} onChange={(e) => { setTarget(e.target.value); setRan(false); }}>
              <option value="">Choisir une machine</option>
              {save.servers.map((sv) => (
                <option key={sv.id} value={`host:${sv.id}`}>{sv.name} · hôte :22</option>
              ))}
              {save.vms.map((vm) => (
                <option key={vm.id} value={`vm:${vm.id}`}>{vm.name} · :{vm.port}</option>
              ))}
            </select>
          </div>
          {probe && ran ? <ProbeCard probe={probe} layers={hasTalent(save, "net-1")} /> : <p className="text-sm text-muted">Le test ne devine pas. Il suit le chemin réel.</p>}
          {target ? (
            <Button
              className="mt-3"
              variant="primary"
              onClick={() => {
                setRan(true);
                act((s) => markTested(s));
              }}
            >
              Lancer le test
            </Button>
          ) : null}
        </Panel>
        <Panel title="Redirections">
          {save.forwards.length === 0 ? <p className="text-sm text-muted">La box jette ce qui n'a pas de règle.</p> : null}
          <ul className="space-y-2">
            {save.forwards.map((f) => {
              const line = save.lines.find((l) => l.id === f.lineId);
              return (
                <li key={f.id} className="font-mono text-sm">
                  {line?.name} {line?.publicIp}:{f.extPort} → {f.destIp}:{f.destPort}
                </li>
              );
            })}
          </ul>
          {save.lines.some((l) => l.kind !== "ftth" && l.status === "active") ? (
            <div className="mt-3 flex flex-wrap gap-2">
              {save.lines
                .filter((l) => l.status === "active")
                .map((l) => (
                  <Button key={l.id} onClick={() => act((s) => shiftForwards(s, l.id))}>
                    Tout basculer sur {l.name}
                  </Button>
                ))}
            </div>
          ) : null}
        </Panel>
        {save.servers[0] ? (
          <Panel title="Rappel hôte">
            <NetEditor kind="host" id={save.servers.find((sv) => sv.id === target.slice(5))?.id ?? save.servers[0].id} needsV4={false} />
          </Panel>
        ) : null}
      </div>
    </div>
  );
}

function LineCard({ line }: { line: Line }) {
  const save = useGame((s) => s.save);
  return (
    <li className="border border-line p-3">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <p className="font-medium">{line.name}</p>
        <p className="font-mono text-xs text-muted">
          {line.status === "active" ? "en service" : line.status === "delivered" ? "livrée, pas branchée" : line.status} · rép. {line.prefixRep}
        </p>
      </div>
      <p className="mt-1 font-mono text-xs text-muted">
        {line.publicIp || (line.blockBase ? `${line.blockBase}/${line.prefix}` : "—")}
        {line.monthlyCents ? ` · ${euro(line.monthlyCents)}/mois` : " · déjà payée"}
        {line.mtu < 1500 ? ` · MTU ${line.mtu}` : ""}
        {line.port25 ? " · port 25 ouvert" : " · port 25 bloqué"}
      </p>
      <div className="mt-2 flex flex-wrap gap-2">
        {line.status === "delivered" ? (
          <Button variant="primary" onClick={() => act((s) => activateLine(s, line.id))}>
            Mettre en service
          </Button>
        ) : null}
        {line.blockBase && line.status === "active" ? (
          <Button onClick={() => act((s) => setRouted(s, line.id, !line.routed))}>
            {line.routed ? "Retirer la route du bloc" : "Poser la route du bloc"}
          </Button>
        ) : null}
        {line.kind !== "ftth" && line.status === "active" ? (
          <>
            <Button variant={line.role === "backup" ? "primary" : "ghost"} onClick={() => act((s) => setLineRole(s, line.id, "backup"))}>
              Secours
            </Button>
            <Button variant={line.role === "balance" ? "primary" : "ghost"} onClick={() => act((s) => setLineRole(s, line.id, "balance"))}>
              Répartition
            </Button>
          </>
        ) : null}
      </div>
      {line.blockBase && !line.routed && line.status === "active" ? (
        <p className="mt-2 text-sm text-amber">Les adresses existent sur le papier. Sans route, Internet ne les voit pas.</p>
      ) : null}
    </li>
  );
}
