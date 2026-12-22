import { useEffect, useRef, useState } from "react";
import {
  Bell,
  ClipboardList,
  Cpu,
  LayoutDashboard,
  Network,
  Package,
  Pause,
  Play,
  Server,
  ShoppingCart,
  Sparkles,
  Users,
} from "lucide-react";
import { euro, longDate, clock } from "./format";
import { mrr, monthlyCost, readAlerts, seeEra, setAutoSlow, setGuided, xpToReach } from "./logic";
import { downloadSave, parseSave } from "./save";
import {
  advance,
  beginGame,
  bootGame,
  catchUp,
  chooseSpeed,
  flushSave,
  go,
  replaceGame,
  setToast,
  togglePause,
  useGame,
  act,
} from "./store";
import type { Difficulty, Speed, ViewId } from "./types";
import { Button, Meter, cn, field } from "./ui";
import { Dash } from "./views/Dash";
import { Infra } from "./views/Infra";
import { Market } from "./views/Market";
import { Net } from "./views/Net";
import { Orders } from "./views/Orders";
import { People } from "./views/People";
import { Room } from "./views/Room";
import { Talents } from "./views/Talents";
import { GarageScene } from "./scene/GarageScene";

const NAV: { id: ViewId; label: string; short: string; icon: typeof Server }[] = [
  { id: "dash", label: "Tableau de bord", short: "Bord", icon: LayoutDashboard },
  { id: "room", label: "Salle", short: "Salle", icon: Server },
  { id: "net", label: "Réseau", short: "Réseau", icon: Network },
  { id: "infra", label: "Infra", short: "Infra", icon: Cpu },
  { id: "clients", label: "Clients", short: "Clients", icon: Users },
  { id: "orders", label: "Commandes", short: "Commandes", icon: ClipboardList },
  { id: "stock", label: "Stock", short: "Stock", icon: Package },
  { id: "shop", label: "Boutique", short: "Boutique", icon: ShoppingCart },
  { id: "talents", label: "Talents", short: "Talents", icon: Sparkles },
];

export function Game() {
  const booted = useGame((s) => s.booted);
  const started = useGame((s) => s.save.started);
  const hiddenAt = useRef<number | null>(null);
  const audio = useRef<AudioContext | null>(null);
  const lastBad = useRef<string | null>(null);

  useEffect(() => {
    bootGame();
    const onVis = () => {
      if (document.visibilityState === "hidden") {
        hiddenAt.current = performance.now();
        flushSave();
      } else if (hiddenAt.current) {
        catchUp((performance.now() - hiddenAt.current) / 1000);
        hiddenAt.current = null;
      }
    };
    const onHide = () => flushSave();
    document.addEventListener("visibilitychange", onVis);
    window.addEventListener("pagehide", onHide);
    return () => {
      document.removeEventListener("visibilitychange", onVis);
      window.removeEventListener("pagehide", onHide);
    };
  }, []);

  useEffect(() => {
    let last = performance.now();
    let frame = 0;
    const loop = (now: number) => {
      const dt = Math.min(0.1, (now - last) / 1000);
      last = now;
      advance(dt);
      frame = requestAnimationFrame(loop);
    };
    frame = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      if (e.code === "Space") {
        e.preventDefault();
        togglePause();
      } else if (e.key === "1") chooseSpeed(1);
      else if (e.key === "2") chooseSpeed(2);
      else if (e.key === "3") chooseSpeed(3);
      else if (e.key === "5") chooseSpeed(5);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const badId = useGame((s) => s.save.alerts.find((a) => a.level === "bad")?.id ?? null);
  useEffect(() => {
    if (!badId || badId === lastBad.current) return;
    lastBad.current = badId;
    if (!booted || !started) return;
    const Ctx = window.AudioContext;
    if (!Ctx) return;
    if (!audio.current) audio.current = new Ctx();
    const ctx = audio.current;
    if (ctx.state === "suspended") void ctx.resume();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.frequency.value = 392;
    gain.gain.value = 0.03;
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.18);
    osc.stop(ctx.currentTime + 0.2);
  }, [badId, booted, started]);

  if (!started) return <Boot />;
  return <Shell />;
}

function Boot() {
  const hasSave = useRef(false);
  const [name, setName] = useState("Atelier Nord");
  const [difficulty, setDifficulty] = useState<Difficulty>("normal");
  const [guided, setGuidedMode] = useState(true);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    hasSave.current = Boolean(parseSave(localStorage.getItem("uptime-save-v1") ?? "")?.started);
    setReady(true);
  }, []);

  return (
    <main className="grid min-h-dvh bg-bg lg:grid-cols-[minmax(0,1.05fr)_minmax(18rem,0.95fr)]">
      <section className="order-2 flex flex-col justify-center px-5 py-8 lg:order-1 lg:px-12">
        <p className="font-mono text-xs uppercase tracking-widest text-amber">Ère 1 · Garage</p>
        <h1 className="glow-title mt-2 text-5xl font-medium tracking-tight">UPTIME</h1>
        <p className="mt-3 max-w-md text-base text-muted">
          Fais grandir un hébergeur. Rien ne marche tout seul : tu poses l'adresse, la route, le port. Si tu sautes une étape, le client revient.
        </p>
        <form
          className="mt-8 max-w-md space-y-4"
          onSubmit={(e) => {
            e.preventDefault();
            beginGame({ name, difficulty, guided });
          }}
        >
          <label className="block text-sm text-muted">
            Enseigne
            <input className={field} value={name} onChange={(e) => setName(e.target.value)} maxLength={32} />
          </label>
          <fieldset>
            <legend className="mb-2 text-sm text-muted">Difficulté</legend>
            <div className="grid gap-2 sm:grid-cols-3">
              {(
                [
                  ["calm", "Tranquille", "Pannes rares, délais larges"],
                  ["normal", "Normal", "Le rythme du métier"],
                  ["oncall", "Astreinte", "Plus de pannes, clients pressés"],
                ] as const
              ).map(([id, label, hint]) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setDifficulty(id)}
                  className={cn("border px-3 py-2 text-left", difficulty === id ? "border-amber bg-surface" : "border-line")}
                >
                  <span className="block text-sm font-medium">{label}</span>
                  <span className="text-xs text-muted">{hint}</span>
                </button>
              ))}
            </div>
          </fieldset>
          <fieldset>
            <legend className="mb-2 text-sm text-muted">Lecture</legend>
            <div className="grid grid-cols-2 gap-2">
              <button type="button" onClick={() => setGuidedMode(true)} className={cn("min-h-11 border px-3 text-sm", guided ? "border-amber" : "border-line")}>
                Guidé
              </button>
              <button type="button" onClick={() => setGuidedMode(false)} className={cn("min-h-11 border px-3 text-sm", !guided ? "border-amber" : "border-line")}>
                Sysadmin
              </button>
            </div>
            <p className="mt-2 text-sm text-muted">
              {guided ? "Des options prêtes, avec ce qu'elles coûtent." : "Tu écris l'adresse, le masque, la passerelle."}
            </p>
          </fieldset>
          <div className="flex flex-wrap gap-2">
            <Button type="submit" variant="primary">
              Ouvrir le garage
            </Button>
            {ready && hasSave.current ? (
              <Button
                onClick={() => {
                  const saved = parseSave(localStorage.getItem("uptime-save-v1") ?? "");
                  if (saved?.started) replaceGame(saved);
                }}
              >
                Continuer
              </Button>
            ) : null}
          </div>
        </form>
      </section>
      <aside className="relative order-1 h-64 border-b border-line lg:order-2 lg:h-auto lg:border-b-0">
        <GarageScene poster />
        <p className="pointer-events-none absolute bottom-3 left-4 font-mono text-xs text-amber/80">garage · 16 A · box du salon</p>
      </aside>
    </main>
  );
}

function Shell() {
  const save = useGame((s) => s.save);
  const view = useGame((s) => s.view);
  const toast = useGame((s) => s.toast);
  const menu = useGame((s) => s.menu);
  const bell = useGame((s) => s.bell);
  const [wipe, setWipe] = useState(false);
  const rate = mrr(save) - monthlyCost(save);
  const next = xpToReach(Math.min(40, save.level + 1));
  const prev = xpToReach(save.level);
  const unread = save.alerts.filter((a) => !a.read).length;
  const tickets = save.tickets.filter((t) => t.status === "open").length;
  const orders = save.orders.filter((o) => o.status === "open").length;

  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(null), 4200);
    return () => window.clearTimeout(t);
  }, [toast]);

  return (
    <div className="flex h-dvh flex-col bg-bg">
      <header className="relative z-20 border-b border-line bg-surface/95 backdrop-blur-sm">
        <div className="flex items-center gap-3 px-3 py-2">
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium">{save.name}</p>
            <p className="font-mono text-xs text-muted">
              {longDate(save.minute)} · {clock(save.minute)}
            </p>
          </div>
          <div className="text-right">
            <p className="font-mono text-[10px] uppercase tracking-widest text-amber">/caisse</p>
            <p className="font-mono text-base text-ok">{euro(save.cash)}</p>
            <p className={cn("font-mono text-xs", rate >= 0 ? "text-ok" : "text-danger")}>{euro(rate)}/mois</p>
          </div>
          <button type="button" className="w-24 text-left" onClick={() => go("talents")}>
            <p className="font-mono text-xs">
              Niv. {save.level}
              {save.talentPoints > 0 ? <span className="text-amber"> · {save.talentPoints}</span> : null}
            </p>
            <Meter value={save.xp - prev} max={Math.max(1, next - prev)} />
          </button>
          <button
            type="button"
            className="relative inline-flex size-11 items-center justify-center border border-line"
            onClick={() => {
              useGame.setState({ bell: !bell, menu: false });
              act((s) => readAlerts(s));
            }}
            aria-label="Alertes"
          >
            <Bell className="size-4" />
            {unread > 0 ? <span className="absolute right-1 top-1 size-2 rounded-full bg-amber" /> : null}
          </button>
          <button
            type="button"
            className="inline-flex h-11 items-center border border-line px-3 text-sm"
            onClick={() => useGame.setState({ menu: !menu, bell: false })}
          >
            Partie
          </button>
        </div>
        <div className="flex items-center gap-2 overflow-x-auto px-3 pb-2">
          <div className="flex shrink-0 border border-line">
            {([0, 1, 2, 3, 5] as Speed[]).map((sp) => (
              <button
                key={sp}
                type="button"
                className={cn("min-h-11 min-w-11 font-mono text-sm", save.speed === sp ? "bg-amber text-ink" : "text-fg")}
                onClick={() => chooseSpeed(sp)}
              >
                {sp === 0 ? <Pause className="mx-auto size-4" /> : sp === 1 && save.speed === 0 ? <Play className="mx-auto size-4" /> : `×${sp}`}
              </button>
            ))}
          </div>
          <button type="button" className="min-h-11 shrink-0 px-2 text-sm text-muted" onClick={togglePause}>
            {save.speed === 0 ? "Temps figé" : "Pause"}
          </button>
          <button
            type="button"
            className={cn("min-h-11 shrink-0 border px-3 text-sm", save.guided ? "border-amber text-amber" : "border-line")}
            onClick={() => act((s) => setGuided(s, !s.guided))}
          >
            {save.guided ? "Guidé" : "Sysadmin"}
          </button>
          <button
            type="button"
            className={cn("min-h-11 shrink-0 px-2 text-sm", save.autoSlow ? "text-amber" : "text-muted")}
            onClick={() => act((s) => setAutoSlow(s, !s.autoSlow))}
          >
            ×1 si critique
          </button>
        </div>
      </header>

      {save.breakerTripped ? (
        <p className="bg-danger px-3 py-2 text-sm text-ink">Disjoncteur ouvert. Tout est coupé, box comprise. Baisse l'appel, puis réarme dans la salle.</p>
      ) : null}
      {save.did.era && !save.did.eraSeen ? (
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-amber bg-surface px-3 py-2 text-sm">
          <p>Le garage a atteint son mur. La colocation n'est pas encore jouable — la partie continue.</p>
          <Button onClick={() => act((s) => seeEra(s))}>Compris</Button>
        </div>
      ) : null}
      {toast ? (
        <p
          className={cn(
            "border-b px-3 py-2 text-sm",
            toast.level === "bad" ? "border-danger bg-raised text-danger" : toast.level === "warn" ? "border-heat bg-raised text-heat" : "border-line bg-raised text-fg",
          )}
        >
          {toast.text}
        </p>
      ) : null}

      <nav className="relative z-20 flex gap-1 overflow-x-auto border-b border-line bg-surface/90 px-2 backdrop-blur-sm">
        {NAV.map((item) => {
          const Icon = item.icon;
          const badge = item.id === "clients" ? tickets : item.id === "orders" ? orders : 0;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => go(item.id)}
              className={cn(
                "inline-flex min-h-11 shrink-0 items-center gap-2 px-3 text-sm",
                view === item.id ? "border-b-2 border-amber text-amber" : "text-muted",
              )}
            >
              <Icon className="size-4" />
              <span className="md:hidden">{item.short}</span>
              <span className="hidden md:inline">{item.label}</span>
              {badge > 0 ? <span className="font-mono text-xs text-amber">{badge}</span> : null}
            </button>
          );
        })}
      </nav>

      <div className="relative min-h-0 flex-1">
        <div className="absolute inset-0 z-0">
          <GarageScene active={view === "room"} />
        </div>
        {menu ? <Menu wipe={wipe} setWipe={setWipe} /> : null}
        {bell ? <Alerts /> : null}
        <div className={cn("relative z-10 h-full", view === "room" ? "pointer-events-none" : "overflow-y-auto")}>
          {view === "room" ? (
            <Room />
          ) : (
            <div className="mx-auto w-full max-w-6xl p-3 md:p-4">
              {view === "dash" ? <Dash /> : null}
              {view === "net" ? <Net /> : null}
              {view === "infra" ? <Infra /> : null}
              {view === "clients" ? <People /> : null}
              {view === "orders" ? <Orders /> : null}
              {view === "stock" || view === "shop" ? <Market /> : null}
              {view === "talents" ? <Talents /> : null}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function Menu({ wipe, setWipe }: { wipe: boolean; setWipe: (v: boolean) => void }) {
  const save = useGame((s) => s.save);
  return (
    <div className="absolute right-3 top-3 z-20 w-72 border border-line bg-surface p-3 shadow-none">
      <p className="mb-2 text-sm font-medium">Partie</p>
      <div className="flex flex-col gap-2">
        <Button onClick={() => downloadSave(save)}>Exporter</Button>
        <label className="inline-flex min-h-11 cursor-pointer items-center justify-center border border-line px-3 text-sm">
          Importer
          <input
            type="file"
            accept="application/json"
            className="sr-only"
            onChange={async (e) => {
              const file = e.target.files?.[0];
              if (!file) return;
              const parsed = parseSave(await file.text());
              if (!parsed?.started) {
                setToast("Fichier illisible.");
                return;
              }
              replaceGame(parsed);
            }}
          />
        </label>
        {wipe ? (
          <Button
            variant="danger"
            onClick={() => beginGame({ name: save.name, difficulty: save.difficulty, guided: save.guided })}
          >
            Confirmer la nouvelle partie
          </Button>
        ) : (
          <Button variant="danger" onClick={() => setWipe(true)}>
            Nouvelle partie
          </Button>
        )}
      </div>
    </div>
  );
}

function Alerts() {
  const save = useGame((s) => s.save);
  return (
    <div className="absolute right-3 top-3 z-20 max-h-80 w-80 overflow-y-auto border border-line bg-surface p-3">
      {save.alerts.length === 0 ? <p className="text-sm text-muted">Rien à signaler.</p> : null}
      <ul className="space-y-2">
        {save.alerts.slice(0, 12).map((a) => (
          <li key={a.id} className={cn("text-sm", a.level === "bad" ? "text-danger" : a.level === "warn" ? "text-amber" : "")}>
            <span className="mr-2 font-mono text-xs text-muted">{clock(a.minute)}</span>
            {a.text}
          </li>
        ))}
      </ul>
    </div>
  );
}
