import { BONUSES, BREAKER_W, OBJECTIVES, POSTMORTEMS } from "../data";
import { clock, euro, ram as ramLabel, remain, tensionLabel } from "../format";
import { bonusDone, checklist, hideChecklist, mrr, monthlyCost, objectiveDone, pickPostmortem, startChantier } from "../logic";
import { act, go, useGame } from "../store";
import { Button, Kicker, Meter, Panel } from "../ui";

export function Dash() {
  const save = useGame((s) => s.save);
  const rate = mrr(save) - monthlyCost(save);
  const items = checklist(save);
  const openOrders = save.orders.filter((o) => o.status === "open");
  const openTickets = save.tickets.filter((t) => t.status === "open");
  const pendingPm = save.incidents.filter((i) => i.closedAt && !i.postmortem && POSTMORTEMS[i.kind]);

  return (
    <div className="grid gap-4 xl:grid-cols-[minmax(0,1.4fr)_minmax(18rem,0.8fr)]">
      <div className="space-y-4">
        {save.checklistHides < 3 && items.some((i) => !i.done) ? (
          <Panel
            title="À faire, dans l'ordre"
            aside={
              <button type="button" className="min-h-11 text-sm text-muted" onClick={() => act((s) => hideChecklist(s))}>
                Masquer ({3 - save.checklistHides})
              </button>
            }
          >
            <ol className="space-y-2">
              {items.map((item) => (
                <li key={item.id} className="flex items-center justify-between gap-3 text-sm">
                  <span className={item.done ? "text-muted line-through" : ""}>
                    <span className={item.done ? "text-ok" : "text-amber"}>{item.done ? "ok" : "·"} </span>
                    {item.label}
                  </span>
                  {!item.done ? (
                    <Button
                      onClick={() =>
                        go(item.id === "fw" ? "net" : item.id === "vm" || item.id === "test" || item.id === "go" ? "orders" : "room")
                      }
                    >
                      Voir
                    </Button>
                  ) : null}
                </li>
              ))}
            </ol>
          </Panel>
        ) : null}

        <div className="grid gap-3 sm:grid-cols-2">
          <Panel title="Courant">
            <p className="font-mono text-2xl">{save.env.watts.toLocaleString("fr-FR")} W</p>
            <p className="mb-2 text-sm text-muted">sur {BREAKER_W.toLocaleString("fr-FR")} W · 16 A</p>
            <Meter value={save.env.watts} max={BREAKER_W} tone={save.env.watts > 2800 ? "danger" : "amber"} />
            <p className="mt-2 text-sm text-muted">Tension du parc : {tensionLabel(save.techDebt)}. Les raccourcis se paient en pannes.</p>
          </Panel>
          <Panel title="Garage">
            <p className="font-mono text-2xl">{save.env.indoor.toFixed(1)} °C</p>
            <p className="mb-2 text-sm text-muted">
              dehors {save.env.outdoor.toFixed(1)} °C{save.env.throttle < 1 ? " · machines bridées" : ""}
            </p>
            <Meter value={save.env.indoor} max={45} tone={save.env.indoor >= 34 ? "danger" : "ok"} />
            <p className="mt-2 text-sm text-muted">
              {save.ac.owned ? (save.ac.on ? "Clim allumée, 800 W." : "Clim posée, éteinte.") : "Pas de clim. L'été, ça compte."}
            </p>
          </Panel>
        </div>

        <Panel title="Objectifs du garage" aside={<span className="font-mono text-xs text-muted">ère 1</span>}>
          <ul className="space-y-2">
            {OBJECTIVES.map((o) => {
              const done = objectiveDone(save, o.id);
              return (
                <li key={o.id} className="text-sm">
                  <span className={done ? "text-ok" : "text-amber"}>{done ? "fait" : "à faire"} — </span>
                  <span className="font-medium">{o.name}</span>
                  <span className="block text-muted">{o.detail}</span>
                </li>
              );
            })}
          </ul>
          <div className="mt-4 border-t border-line pt-3">
            <Kicker>Bonus</Kicker>
            <ul className="mt-2 space-y-1 text-sm text-muted">
              {BONUSES.map((b) => (
                <li key={b.id}>
                  <span className={bonusDone(save, b.id) ? "text-ok" : ""}>{bonusDone(save, b.id) ? "ok · " : "· "}</span>
                  {b.name}
                </li>
              ))}
            </ul>
          </div>
          {save.techDebt >= 4 ? (
            <Button className="mt-3" onClick={() => act((s) => startChantier(s))}>
              Remise à plat · 40 € · 4 h
            </Button>
          ) : null}
        </Panel>
      </div>

      <div className="space-y-4">
        <Panel title="En cours" aside={<span className="font-mono text-xs text-muted">{euro(rate)}/mois</span>}>
          {openOrders.length === 0 && openTickets.length === 0 ? (
            <p className="text-sm text-muted">Rien dans la file. Le temps amène la suite.</p>
          ) : null}
          <ul className="space-y-2">
            {openOrders.map((o) => (
              <li key={o.id}>
                <button
                  type="button"
                  className="w-full border border-line px-3 py-2 text-left hover:border-amber"
                  onClick={() => go("orders", o.id)}
                >
                  <span className="block text-sm font-medium">{o.client}</span>
                  <span className="font-mono text-xs text-muted">
                    {o.title} · {remain(save.minute, o.dueAt)} · {euro(o.setupCents)} + {euro(o.monthlyCents)}/mois
                  </span>
                </button>
              </li>
            ))}
            {openTickets.map((t) => (
              <li key={t.id}>
                <button type="button" className="w-full border border-danger px-3 py-2 text-left" onClick={() => go("clients")}>
                  <span className="block text-sm font-medium">{t.client}</span>
                  <span className="font-mono text-xs text-danger">ticket · {remain(save.minute, t.openedAt + t.slaMinutes)}</span>
                </button>
              </li>
            ))}
          </ul>
        </Panel>
        {pendingPm.map((inc) => {
          const table = POSTMORTEMS[inc.kind];
          if (!table) return null;
          return (
            <Panel key={inc.id} title={inc.title}>
              <p className="mb-3 text-sm text-muted">Une amélioration, permanente. Tu n'en gardes qu'une.</p>
              <div className="space-y-2">
                {table.options.map((o) => (
                  <button
                    key={o.id}
                    type="button"
                    className="block w-full border border-line px-3 py-2 text-left hover:border-amber"
                    onClick={() => act((s) => pickPostmortem(s, inc.id, o.id))}
                  >
                    <span className="block text-sm font-medium">{o.name}</span>
                    <span className="text-sm text-muted">{o.detail}</span>
                  </button>
                ))}
              </div>
            </Panel>
          );
        })}
        <Panel title="Journal">
          <ul className="space-y-2">
            {save.log.slice(0, 10).map((line, i) => (
              <li key={`${line.m}-${i}`} className="text-sm">
                <span className="mr-2 font-mono text-xs text-muted">{clock(line.m)}</span>
                <span className={line.level === "bad" ? "text-danger" : line.level === "warn" ? "text-amber" : ""}>{line.text}</span>
              </li>
            ))}
          </ul>
        </Panel>
        <p className="font-mono text-xs text-muted">
          {save.deliveries.filter((d) => d.active).length} clients · {ramLabel(save.servers.reduce((a, sv) => a + sv.ramMb, 0))} de RAM
        </p>
      </div>
    </div>
  );
}

