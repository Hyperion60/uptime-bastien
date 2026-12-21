import { useEffect, useState } from "react";
import { CENT_PER_KWH } from "../data";
import { euro, ram, remain } from "../format";
import {
  createVm,
  deliver,
  hasTalent,
  hostUse,
  markOrderTested,
  probeVm,
  refuseOrder,
  serviceOk,
} from "../logic";
import { act, useGame } from "../store";
import { Button, Panel, ProbeCard, cn } from "../ui";
import { ForwardBox, NetEditor } from "../widgets";

const STEPS = ["Hôte", "VM", "Réseau", "Entrée", "Test", "Livrer"];

export function Orders() {
  const save = useGame((s) => s.save);
  const focus = useGame((s) => s.focusOrder);
  const open = save.orders.filter((o) => o.status === "open");
  const [orderId, setOrderId] = useState<string | null>(focus ?? open[0]?.id ?? null);
  const [step, setStep] = useState(0);
  const [hostId, setHostId] = useState<string>("");
  const [vmId, setVmId] = useState<string>("");
  const [saw, setSaw] = useState(false);
  const [over, setOver] = useState(false);

  useEffect(() => {
    if (focus) {
      setOrderId(focus);
      setStep(0);
      setSaw(false);
    }
  }, [focus]);

  useEffect(() => {
    if (step === 4 && orderId) {
      setSaw(true);
      act((s) => markOrderTested(s, orderId));
    }
    // une fois par commande, pas à chaque retour sur l'étape
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [step, orderId]);

  const order = save.orders.find((o) => o.id === orderId) ?? null;
  const hosts = save.servers.filter((sv) => sv.hypervisor && sv.powered && !sv.diskDead);
  const vm = save.vms.find((v) => v.id === vmId) ?? null;

  return (
    <div className="grid gap-4 lg:grid-cols-[18rem_minmax(0,1fr)]">
      <div className="space-y-2">
        {open.length === 0 ? <p className="text-sm text-muted">File vide.</p> : null}
        {open.map((o) => (
          <button
            key={o.id}
            type="button"
            onClick={() => {
              setOrderId(o.id);
              setStep(0);
              setSaw(false);
              setVmId("");
            }}
            className={cn("block w-full border px-3 py-2 text-left", o.id === orderId ? "border-amber bg-surface" : "border-line")}
          >
            <span className="block text-sm font-medium">{o.client}</span>
            <span className="font-mono text-xs text-muted">
              {o.title} · {remain(save.minute, o.dueAt)}
            </span>
          </button>
        ))}
        <Past />
      </div>

      {order && order.status === "open" ? (
        <Panel title={`${order.client} — ${order.title}`}>
          <p className="text-sm text-muted">{order.blurb}</p>
          <p className="mt-2 font-mono text-sm">
            {order.vcpu} vCPU · {ram(order.ramMb)} · {order.diskGb} Go · {order.image} · port {order.port}
            {order.needsV4 ? " · IPv4 exigée" : " · IPv6 accepté"}
          </p>
          <p className="mt-1 font-mono text-sm text-amber">
            {euro(order.setupCents)} à la livraison · {euro(order.monthlyCents)}/mois · délai {remain(save.minute, order.dueAt)}
          </p>
          {hasTalent(save, "biz-1") && hosts[0] ? (
            <p className="mt-1 text-sm text-muted">
              Marge estimée {euro(Math.round(order.monthlyCents - ((hosts[0].watts * order.vcpu) / hosts[0].cpu / 1000) * 24 * 30 * CENT_PER_KWH))}/mois, électricité seulement, sur {hosts[0].name}.
            </p>
          ) : null}
          <div className="mt-4 flex gap-2 overflow-x-auto">
            {STEPS.map((label, i) => (
              <button
                key={label}
                type="button"
                className={cn("min-h-11 shrink-0 px-2 font-mono text-xs", i === step ? "text-amber" : "text-muted")}
                onClick={() => setStep(i)}
              >
                {i + 1} {label}
              </button>
            ))}
          </div>

          <div className="mt-4">
            {step === 0 ? (
              <div className="space-y-2">
                {hosts.length === 0 ? <p className="text-sm text-muted">Aucun hyperviseur allumé. Ça se prépare dans la salle.</p> : null}
                {hosts.map((h) => {
                  const use = hostUse(save, h.id);
                  const fit = h.cpu - use.cpu >= order.vcpu && h.ramMb - use.ram >= order.ramMb && h.diskGb - use.disk >= order.diskGb;
                  return (
                    <button
                      key={h.id}
                      type="button"
                      onClick={() => {
                        setHostId(h.id);
                        setStep(1);
                      }}
                      className={cn("block w-full border px-3 py-2 text-left", hostId === h.id ? "border-amber" : "border-line")}
                    >
                      <span className="text-sm font-medium">{h.name}</span>
                      <span className="mt-1 block text-sm text-muted">
                        libre {Math.max(0, h.cpu - use.cpu)}c · {ram(Math.max(0, h.ramMb - use.ram))} · {Math.max(0, h.diskGb - use.disk)} Go
                        {fit ? "" : " — trop juste sans surallocation"}
                      </span>
                    </button>
                  );
                })}
              </div>
            ) : null}

            {step === 1 ? (
              <div className="space-y-3">
                <Button
                  variant="primary"
                  disabled={!hostId}
                  onClick={() => {
                    const before = new Set(save.vms.map((v) => v.id));
                    const ok = act((s) =>
                      createVm(s, {
                        hostId,
                        name: order.client.slice(0, 18),
                        vcpu: order.vcpu,
                        ramMb: order.ramMb,
                        diskGb: order.diskGb,
                        image: order.image,
                        port: order.port,
                        oversell: over,
                      }),
                    );
                    if (!ok) return;
                    const created = useGame.getState().save.vms.find((v) => !before.has(v.id));
                    if (created) {
                      setVmId(created.id);
                      setStep(2);
                    }
                  }}
                >
                  Créer la VM du devis
                </Button>
                <label className="flex min-h-11 items-center gap-2 text-sm">
                  <input type="checkbox" checked={over} onChange={(e) => setOver(e.target.checked)} />
                  Surallouer si les cœurs manquent
                </label>
                <p className="text-sm text-muted">Ou reprendre une VM déjà là, sans client.</p>
                {save.vms
                  .filter((v) => !save.deliveries.some((d) => d.active && d.vmId === v.id))
                  .map((v) => (
                    <button
                      key={v.id}
                      type="button"
                      className="block w-full border border-line px-3 py-2 text-left text-sm"
                      onClick={() => {
                        setVmId(v.id);
                        setHostId(v.hostId);
                        setStep(2);
                      }}
                    >
                      {v.name} · {v.status} · {v.image} · :{v.port}
                    </button>
                  ))}
              </div>
            ) : null}

            {step === 2 && vm ? (
              <div className="space-y-3">
                {vm.status === "creating" ? (
                  <p className="text-sm text-amber">Installation en cours · {remain(save.minute, vm.readyAt ?? save.minute)}. Le réseau peut se poser pendant ce temps.</p>
                ) : null}
                <NetEditor kind="vm" id={vm.id} needsV4={order.needsV4} />
                <Button variant="primary" onClick={() => setStep(3)}>Continuer</Button>
              </div>
            ) : null}
            {step === 2 && !vm ? <p className="text-sm text-muted">Choisis ou crée la VM d'abord.</p> : null}

            {step === 3 && vm ? (
              <div className="space-y-3">
                <ForwardBox destIp={vm.ip} destPort={vm.port} />
                <Button variant="primary" onClick={() => setStep(4)}>Continuer</Button>
              </div>
            ) : null}

            {step === 4 && vm ? (
              <div className="space-y-3">
                <ProbeCard probe={probeVm(save, vm.id, order)} layers={hasTalent(save, "net-1")} />
                <Button variant="primary" onClick={() => setStep(5)}>Vers la livraison</Button>
              </div>
            ) : null}

            {step === 5 && vm ? (
              <Deliver orderId={order.id} vmId={vm.id} saw={saw} />
            ) : null}
            {step === 5 && !vm ? <p className="text-sm text-muted">Pas de VM à livrer.</p> : null}
          </div>
          {hasTalent(save, "biz-2") ? (
            <Button className="mt-4" variant="danger" onClick={() => act((s) => refuseOrder(s, order.id))}>
              Refuser la commande
            </Button>
          ) : (
            <p className="mt-4 text-sm text-muted">Sans le talent Refuser, une commande se livre ou elle expire.</p>
          )}
        </Panel>
      ) : (
        <Panel title="Commandes">
          <p className="text-sm text-muted">Choisis une commande ouverte. Le client attend un service réel, pas une case cochée.</p>
        </Panel>
      )}
    </div>
  );
}

function Deliver({ orderId, vmId, saw }: { orderId: string; vmId: string; saw: boolean }) {
  const save = useGame((s) => s.save);
  const order = save.orders.find((o) => o.id === orderId);
  const vm = save.vms.find((v) => v.id === vmId);
  if (!order || !vm) return null;
  const probe = probeVm(save, vm.id, order);
  const good = serviceOk(probe.issues);
  return (
    <div className="space-y-3">
      <p className="text-sm">{good ? "Le test est vert. Tu peux livrer." : "Le test n'est pas vert. Livrer quand même crée un ticket."}</p>
      <Button variant="primary" onClick={() => act((s) => deliver(s, orderId, vmId, saw || good))}>
        {good ? "Valider et livrer" : "Livrer quand même"}
      </Button>
    </div>
  );
}

function Past() {
  const save = useGame((s) => s.save);
  const done = save.orders.filter((o) => o.status !== "open").slice(0, 6);
  if (!done.length) return null;
  return (
    <div className="pt-3">
      <p className="mb-1 font-mono text-xs uppercase tracking-widest text-muted">Passées</p>
      {done.map((o) => (
        <p key={o.id} className="text-xs text-muted">
          {o.client} · {o.status === "delivered" ? "livrée" : o.status === "expired" ? "expirée" : "refusée"}
        </p>
      ))}
    </div>
  );
}
