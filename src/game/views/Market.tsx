import { useState } from "react";
import { CATALOG, RACK_U } from "../data";
import { euro, ram, remain } from "../format";
import { buy, placeAc, placeRouter, placeServer, rangeFree, sellStock, wireBackup, wireProbe } from "../logic";
import { act, useGame } from "../store";
import { Button, Kicker, Panel } from "../ui";

export function Market() {
  const view = useGame((s) => s.view);
  return view === "stock" ? <Stock /> : <Shop />;
}

function Shop() {
  const save = useGame((s) => s.save);
  const cats = ["Serveurs", "Réseau", "Énergie", "Stockage"] as const;
  return (
    <div className="space-y-6">
      <p className="max-w-2xl text-sm text-muted">
        Caisse {euro(save.cash)}. Rien de livré n'est en service tout seul : un routeur se câble, une ligne se raccorde, une sonde se branche.
      </p>
      {cats.map((cat) => (
        <section key={cat}>
          <Kicker>{cat}</Kicker>
          <div className="mt-2 grid gap-3 md:grid-cols-2">
            {CATALOG.filter((c) => c.cat === cat).map((item) => (
              <Panel key={item.id} title={item.name}>
                <p className="text-sm text-muted">{item.blurb}</p>
                <p className="mt-2 font-mono text-sm">
                  {item.price ? euro(item.price) : "sans frais"}
                  {item.monthly ? ` + ${euro(item.monthly)}/mois` : ""} · {item.leadDays} j
                  {item.cpu ? ` · ${item.cpu}c ${item.ramMb ? ram(item.ramMb) : ""} ${item.watts ?? ""} W` : ""}
                </p>
                <Button className="mt-3" variant="primary" disabled={save.cash < item.price} onClick={() => act((s) => buy(s, item.id))}>
                  Commander
                </Button>
              </Panel>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}

function Stock() {
  const save = useGame((s) => s.save);
  const [pick, setPick] = useState<string | null>(null);
  const item = save.stock.find((i) => i.id === pick) ?? null;
  const cat = CATALOG.find((c) => c.id === item?.catalogId);
  const u = cat?.u ?? 1;

  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <Panel title="En stock">
        {save.stock.length === 0 && save.purchases.length === 0 ? (
          <p className="text-sm text-muted">L'étagère de pièces est vide.</p>
        ) : null}
        <ul className="space-y-2">
          {save.stock.map((it) => {
            const info = CATALOG.find((c) => c.id === it.catalogId);
            return (
              <li key={it.id} className="flex flex-wrap items-center justify-between gap-2 border border-line px-3 py-2">
                <span className="text-sm">{info?.name ?? it.kind}</span>
                <span className="flex gap-2">
                  <Button
                    onClick={() => {
                      if (it.kind === "server" || it.kind === "router") setPick(it.id);
                      else if (it.kind === "ac") act((s) => placeAc(s));
                      else if (it.kind === "probe") act((s) => wireProbe(s));
                      else if (it.kind === "backup") act((s) => wireBackup(s));
                    }}
                  >
                    {it.kind === "server" || it.kind === "router" ? "Placer" : it.kind === "disk" ? "Pièce" : "Brancher"}
                  </Button>
                  <Button variant="danger" onClick={() => act((s) => sellStock(s, it.id))}>
                    Vendre
                  </Button>
                </span>
              </li>
            );
          })}
        </ul>
        {save.purchases.length ? (
          <div className="mt-4">
            <Kicker>En livraison</Kicker>
            <ul className="mt-2 space-y-1 text-sm text-muted">
              {save.purchases.map((p) => {
                const info = CATALOG.find((c) => c.id === p.catalogId);
                return (
                  <li key={p.id}>
                    {info?.name} · {remain(save.minute, p.arrivesAt)}
                  </li>
                );
              })}
            </ul>
          </div>
        ) : null}
        <p className="mt-4 text-sm text-muted">
          {save.probeWired ? "Sonde SMART branchée. " : ""}
          {save.backupWired ? "Disque de sauvegarde branché. " : ""}
          {save.ac.owned ? "Clim dans le garage." : ""}
        </p>
      </Panel>
      <Panel title="Emplacement">
        {item && (item.kind === "server" || item.kind === "router") ? (
          <div>
            <p className="mb-3 text-sm text-muted">
              {cat?.name} occupe {u}U. Les cases libres sont cliquables.
            </p>
            <div className="grid grid-cols-4 gap-2">
              {Array.from({ length: RACK_U }, (_, i) => i + 1).map((slot) => {
                const free = rangeFree(save, slot, u);
                return (
                  <Button
                    key={slot}
                    disabled={!free}
                    variant={free ? "primary" : "ghost"}
                    onClick={() => {
                      const ok =
                        item.kind === "router" ? act((s) => placeRouter(s, slot)) : act((s) => placeServer(s, item.id, slot));
                      if (ok) setPick(null);
                    }}
                  >
                    U{slot}
                  </Button>
                );
              })}
            </div>
          </div>
        ) : (
          <p className="text-sm text-muted">Choisis un serveur ou le routeur pour le poser sur l'étagère. Les disques restent des pièces.</p>
        )}
      </Panel>
    </div>
  );
}
