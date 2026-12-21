import { useEffect, useState } from "react";
import { addForward, applyChoice, applyManual, netChoices, removeForward } from "./logic";
import { act, useGame } from "./store";
import { Button, field } from "./ui";

export function NetEditor({
  kind,
  id,
  needsV4,
}: {
  kind: "vm" | "host";
  id: string;
  needsV4: boolean;
}) {
  const save = useGame((s) => s.save);
  const machine =
    kind === "vm" ? save.vms.find((v) => v.id === id) : save.servers.find((sv) => sv.id === id);
  if (!machine) return null;
  const choices = netChoices(save, needsV4);

  return (
    <div className="space-y-3">
      <p className="font-mono text-xs text-muted">
        {machine.ip
          ? `${machine.ip}/${machine.prefix} via ${machine.gateway || "—"} · MTU ${machine.mtu}${machine.defaultRoute ? " · route défaut" : " · sans route"}`
          : "Pas d'adresse."}
      </p>
      {save.guided ? (
        <div className="space-y-2">
          {choices.length === 0 ? <p className="text-sm text-muted">Aucune option. Active une ligne ou l'IPv6.</p> : null}
          {choices.map((choice) => (
            <button
              key={choice.id}
              type="button"
              onClick={() => act((s) => applyChoice(s, kind, id, choice.id, needsV4))}
              className="block w-full border border-line bg-bg px-3 py-2 text-left hover:border-amber"
            >
              <span className="block text-sm font-medium">{choice.title}</span>
              <span className={`mt-1 block text-sm ${choice.warn ? "text-amber" : "text-muted"}`}>{choice.detail}</span>
            </button>
          ))}
          {!save.boxIpv6 ? (
            <p className="text-sm text-muted">L'IPv6 de la box est éteint. Ça se fait dans Réseau.</p>
          ) : null}
        </div>
      ) : (
        <Manual
          key={id + machine.ip}
          ip={machine.ip}
          prefix={machine.prefix}
          gateway={machine.gateway}
          mtu={machine.mtu}
          route={machine.defaultRoute}
          onApply={(fields) => act((s) => applyManual(s, kind, id, fields))}
        />
      )}
    </div>
  );
}

function Manual({
  ip,
  prefix,
  gateway,
  mtu,
  route,
  onApply,
}: {
  ip: string;
  prefix: number;
  gateway: string;
  mtu: number;
  route: boolean;
  onApply: (fields: { ip: string; mask: string; gateway: string; mtu: number; defaultRoute: boolean }) => void;
}) {
  const [addr, setAddr] = useState(ip);
  const [mask, setMask] = useState(prefix ? `/${prefix}` : "/24");
  const [gw, setGw] = useState(gateway);
  const [size, setSize] = useState(String(mtu || 1500));
  const [def, setDef] = useState(route);
  useEffect(() => {
    setAddr(ip);
    setMask(prefix ? `/${prefix}` : "/24");
    setGw(gateway);
    setSize(String(mtu || 1500));
    setDef(route);
  }, [ip, prefix, gateway, mtu, route]);

  return (
    <div className="grid gap-2">
      <label className="text-sm text-muted">
        Adresse
        <input className={field} value={addr} onChange={(e) => setAddr(e.target.value)} spellCheck={false} />
      </label>
      <label className="text-sm text-muted">
        Masque
        <input className={field} value={mask} onChange={(e) => setMask(e.target.value)} spellCheck={false} />
      </label>
      <label className="text-sm text-muted">
        Passerelle
        <input className={field} value={gw} onChange={(e) => setGw(e.target.value)} spellCheck={false} />
      </label>
      <label className="text-sm text-muted">
        MTU
        <input className={field} value={size} onChange={(e) => setSize(e.target.value)} inputMode="numeric" />
      </label>
      <label className="flex min-h-11 items-center gap-2 text-sm">
        <input type="checkbox" checked={def} onChange={(e) => setDef(e.target.checked)} />
        Route par défaut
      </label>
      <Button
        variant="primary"
        onClick={() => onApply({ ip: addr, mask, gateway: gw, mtu: Number(size) || 1500, defaultRoute: def })}
      >
        Appliquer
      </Button>
    </div>
  );
}

export function ForwardBox({ destIp, destPort }: { destIp: string; destPort: number }) {
  const save = useGame((s) => s.save);
  const [ext, setExt] = useState(String(destPort));
  const [lineId, setLineId] = useState(save.lines.find((l) => l.status === "active")?.id ?? "");
  const mine = save.forwards.filter((f) => f.destIp === destIp && f.destPort === destPort);
  const lines = save.lines.filter((l) => l.status === "active" && !l.blockBase);

  if (!destIp || destIp.includes(":") || !destIp.startsWith("192.168.")) {
    return <p className="text-sm text-muted">Pas de NAT sur cette adresse. Un bloc public se route, il ne se redirige pas.</p>;
  }

  return (
    <div className="space-y-2">
      {mine.length === 0 ? <p className="text-sm text-muted">Aucune redirection vers {destIp}:{destPort}.</p> : null}
      {mine.map((f) => {
        const line = save.lines.find((l) => l.id === f.lineId);
        return (
          <div key={f.id} className="flex items-center justify-between gap-2 border border-line px-3 py-2 text-sm">
            <span className="font-mono">
              {line?.publicIp || line?.name}:{f.extPort} → {f.destIp}:{f.destPort}
            </span>
            <Button onClick={() => act((s) => removeForward(s, f.id))}>Retirer</Button>
          </div>
        );
      })}
      {save.guided ? (
        lines.map((line) => (
          <Button
            key={line.id}
            variant="primary"
            onClick={() =>
              act((s) => addForward(s, { lineId: line.id, extPort: destPort, destIp, destPort }))
            }
          >
            Rediriger {line.publicIp}:{destPort} vers cette machine
          </Button>
        ))
      ) : (
        <div className="grid gap-2 sm:grid-cols-[1fr_8rem_auto]">
          <select className={field} value={lineId} onChange={(e) => setLineId(e.target.value)}>
            {lines.map((l) => (
              <option key={l.id} value={l.id}>
                {l.name}
              </option>
            ))}
          </select>
          <input className={field} value={ext} onChange={(e) => setExt(e.target.value)} inputMode="numeric" />
          <Button
            variant="primary"
            onClick={() =>
              act((s) =>
                addForward(s, { lineId, extPort: Number(ext), destIp, destPort }),
              )
            }
          >
            Ajouter
          </Button>
        </div>
      )}
    </div>
  );
}
