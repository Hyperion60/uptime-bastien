import { useState } from "react";
import { HELP, SYMPTOM } from "../data";
import { euro, remain } from "../format";
import { closeTicket, consultHelp, creditClient, expertTicket, hasTalent, probeVm } from "../logic";
import { act, useGame } from "../store";
import { Button, Meter, Panel, ProbeCard } from "../ui";

export function People() {
  const save = useGame((s) => s.save);
  const open = save.tickets.filter((t) => t.status === "open");
  const [id, setId] = useState(open[0]?.id ?? "");
  const [force, setForce] = useState(false);
  const ticket = save.tickets.find((t) => t.id === id) ?? open[0];

  return (
    <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]">
      <div className="space-y-4">
        <Panel title="Clients">
          {save.deliveries.filter((d) => d.active).length === 0 ? <p className="text-sm text-muted">Personne ne paie encore.</p> : null}
          <ul className="space-y-3">
            {save.deliveries
              .filter((d) => d.active)
              .map((d) => (
                <li key={d.id} className="border border-line p-3">
                  <div className="flex items-baseline justify-between gap-2">
                    <p className="font-medium">{d.client}</p>
                    <p className="font-mono text-xs text-muted">{euro(d.monthlyCents)}/mois</p>
                  </div>
                  <p className="text-sm text-muted">{d.title}</p>
                  <div className="mt-2">
                    <Meter value={d.satisfaction} max={100} tone={d.satisfaction < 40 ? "danger" : "ok"} />
                    <p className="mt-1 font-mono text-xs text-muted">satisfaction {d.satisfaction}</p>
                  </div>
                  {hasTalent(save, "cli-3") ? (
                    <Button className="mt-2" onClick={() => act((s) => creditClient(s, d.id))}>
                      Avoir 15 %
                    </Button>
                  ) : null}
                </li>
              ))}
          </ul>
        </Panel>
        <Panel title="Tickets" aside={<span className="font-mono text-xs text-muted">{open.length} ouverts</span>}>
          {open.length === 0 ? <p className="text-sm text-muted">Aucun ticket. Ça ne durera pas.</p> : null}
          <ul className="space-y-2">
            {open.map((t) => (
              <li key={t.id}>
                <button
                  type="button"
                  onClick={() => {
                    setId(t.id);
                    setForce(false);
                  }}
                  className="w-full border border-line px-3 py-2 text-left hover:border-amber"
                >
                  <span className="block text-sm font-medium">{t.client}</span>
                  <span className={`font-mono text-xs ${t.breached ? "text-danger" : "text-muted"}`}>
                    SLA {remain(save.minute, t.openedAt + t.slaMinutes)}
                    {t.breached ? " · dépassé" : ""}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </Panel>
      </div>

      <div>
        {ticket && ticket.status === "open" ? (
          <Panel title={ticket.client}>
            <p className="text-sm">« {SYMPTOM[ticket.issue]} »</p>
            <p className="mt-2 font-mono text-xs text-muted">
              Aide : le symptôme est gratuit. La suite réduit l'XP. L'expert coûte 80 € et n'apprend rien.
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              <Button onClick={() => act((s) => consultHelp(s, ticket.id, 2))}>Couche · −15 % XP</Button>
              <Button onClick={() => act((s) => consultHelp(s, ticket.id, 3))}>Fiche · −50 % XP</Button>
              <Button variant="danger" onClick={() => act((s) => expertTicket(s, ticket.id))}>
                Expert · 80 €
              </Button>
            </div>
            {ticket.help >= 2 ? (
              <p className="mt-3 text-sm">
                <span className="text-amber">{HELP[ticket.issue].layer}. </span>
                {ticket.help >= 3 ? HELP[ticket.issue].sheet : "La fiche détaille le mécanisme, pas le geste."}
              </p>
            ) : null}
            <div className="mt-4">
              <ProbeCard probe={probeVm(save, ticket.vmId)} layers={hasTalent(save, "net-1") || ticket.help >= 2} />
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              <Button variant="primary" onClick={() => act((s) => closeTicket(s, ticket.id, false))}>
                Clôturer
              </Button>
              <Button variant="danger" onClick={() => (force ? act((s) => closeTicket(s, ticket.id, true)) : setForce(true))}>
                {force ? "Confirmer : clore sans corriger" : "Forcer la clôture"}
              </Button>
            </div>
          </Panel>
        ) : (
          <Panel title="Diagnostic">
            <p className="text-sm text-muted">Ouvre un ticket pour voir ce que le client voit, puis ce que le chemin dit vraiment.</p>
          </Panel>
        )}
      </div>
    </div>
  );
}
