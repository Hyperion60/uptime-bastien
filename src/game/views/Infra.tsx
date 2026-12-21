import { useState } from "react";
import { euro, ram, remain } from "../format";
import { createVm, deleteVm, hasTalent, hostUse, installHyper, restoreVm, setVmRun, snapVm } from "../logic";
import { act, useGame } from "../store";
import type { ImageKind } from "../types";
import { Button, Meter, Panel, field } from "../ui";
import { NetEditor } from "../widgets";

export function Infra() {
  const save = useGame((s) => s.save);
  const [hostId, setHostId] = useState(save.servers.find((sv) => sv.hypervisor)?.id ?? save.servers[0]?.id ?? "");
  const [name, setName] = useState("vm");
  const [vcpu, setVcpu] = useState(1);
  const [mem, setMem] = useState(1024);
  const [disk, setDisk] = useState(20);
  const [image, setImage] = useState<ImageKind>("web");
  const [port, setPort] = useState(80);
  const [over, setOver] = useState(false);

  return (
    <div className="space-y-4">
      <div className="grid gap-3 md:grid-cols-2">
        {save.servers.map((srv) => {
          const use = hostUse(save, srv.id);
          return (
            <Panel key={srv.id} title={srv.name} aside={<span className="font-mono text-xs text-muted">{srv.powered ? "on" : "off"}</span>}>
              <p className="mb-2 text-sm text-muted">
                CPU {use.cpu}/{srv.cpu}
                {save.env.throttle < 1 && srv.powered ? ` · utile ~${Math.round(srv.cpu * save.env.throttle)}` : ""} · RAM {ram(use.ram)}/{ram(srv.ramMb)} · disque {use.disk}/{srv.diskGb} Go
              </p>
              <div className="space-y-2">
                <Meter value={use.cpu} max={Math.max(srv.cpu, 1)} tone={use.cpu > srv.cpu ? "danger" : "amber"} />
                <Meter value={use.ram} max={srv.ramMb} tone="ok" />
              </div>
              {!srv.hypervisor ? (
                <Button className="mt-3" onClick={() => act((s) => installHyper(s, srv.id))}>
                  {srv.hyperReadyAt ? `Installation · ${remain(save.minute, srv.hyperReadyAt)}` : "Installer l'hyperviseur"}
                </Button>
              ) : null}
            </Panel>
          );
        })}
      </div>

      <Panel title="Nouvelle VM">
        <div className="grid gap-2 md:grid-cols-2">
          <label className="text-sm text-muted">
            Hôte
            <select className={field} value={hostId} onChange={(e) => setHostId(e.target.value)}>
              {save.servers.map((sv) => (
                <option key={sv.id} value={sv.id}>{sv.name}</option>
              ))}
            </select>
          </label>
          <label className="text-sm text-muted">
            Nom
            <input className={field} value={name} onChange={(e) => setName(e.target.value)} />
          </label>
          <label className="text-sm text-muted">
            vCPU
            <input className={field} type="number" min={1} value={vcpu} onChange={(e) => setVcpu(Number(e.target.value))} />
          </label>
          <label className="text-sm text-muted">
            RAM (Mo)
            <input className={field} type="number" min={256} step={256} value={mem} onChange={(e) => setMem(Number(e.target.value))} />
          </label>
          <label className="text-sm text-muted">
            Disque (Go)
            <input className={field} type="number" min={5} value={disk} onChange={(e) => setDisk(Number(e.target.value))} />
          </label>
          <label className="text-sm text-muted">
            Image
            <select className={field} value={image} onChange={(e) => setImage(e.target.value as ImageKind)}>
              <option value="web">web</option>
              <option value="game">jeu</option>
              <option value="mail">mail</option>
              <option value="plain">nue</option>
            </select>
          </label>
          <label className="text-sm text-muted">
            Port
            <input className={field} type="number" value={port} onChange={(e) => setPort(Number(e.target.value))} />
          </label>
        </div>
        <label className="mt-3 flex min-h-11 items-center gap-2 text-sm">
          <input type="checkbox" checked={over} onChange={(e) => setOver(e.target.checked)} />
          Surallouer les cœurs — raccourci, dette technique
        </label>
        <Button
          className="mt-2"
          variant="primary"
          onClick={() =>
            act((s) => createVm(s, { hostId, name, vcpu, ramMb: mem, diskGb: disk, image, port, oversell: over }))
          }
        >
          Créer
        </Button>
      </Panel>

      <div className="space-y-3">
        {save.vms.length === 0 ? <p className="text-sm text-muted">Aucune VM. Les commandes s'installent ici, à la main.</p> : null}
        {save.vms.map((vm) => {
          const host = save.servers.find((sv) => sv.id === vm.hostId);
          const client = save.deliveries.find((d) => d.active && d.vmId === vm.id);
          return (
            <Panel key={vm.id} title={vm.name} aside={<span className="font-mono text-xs text-muted">{vm.status}</span>}>
              <p className="text-sm text-muted">
                {host?.name} · {vm.vcpu} vCPU · {ram(vm.ramMb)} · {vm.diskGb} Go · {vm.image} · :{vm.port}
                {client ? ` · ${client.client}` : ""}
                {vm.readyAt && vm.status === "creating" ? ` · prêt dans ${remain(save.minute, vm.readyAt)}` : ""}
              </p>
              <div className="mt-3">
                <NetEditor kind="vm" id={vm.id} needsV4={false} />
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                {vm.status !== "creating" ? (
                  <Button onClick={() => act((s) => setVmRun(s, vm.id, vm.status !== "running"))}>
                    {vm.status === "running" ? "Arrêter" : "Démarrer"}
                  </Button>
                ) : null}
                {hasTalent(save, "sys-3") ? (
                  <>
                    <Button onClick={() => act((s) => snapVm(s, vm.id))}>Instantané</Button>
                    <Button onClick={() => act((s) => restoreVm(s, vm.id))}>Restaurer</Button>
                  </>
                ) : null}
                {!client ? <Button variant="danger" onClick={() => act((s) => deleteVm(s, vm.id))}>Supprimer</Button> : null}
              </div>
              {client ? <p className="mt-2 text-xs text-muted">Liée à {client.client} · {euro(client.monthlyCents)}/mois</p> : null}
            </Panel>
          );
        })}
      </div>
    </div>
  );
}
