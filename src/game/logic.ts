import {
  BONUSES,
  BOX_IP,
  BREAKER_W,
  CATALOG,
  CENT_PER_KWH,
  CLIENTS,
  EPOCH_MINUTE,
  KNOW_LABEL,
  LAN_BASE,
  LAN_GW,
  LINE2_IP,
  OBJECTIVES,
  POSTMORTEMS,
  PRO,
  RACK_U,
  TALENTS,
  TEMPLATES,
  TUN,
  V6_GW,
  V6_PREFIX,
  type CatalogItem,
  type OrderTemplate,
} from "./data.ts";
import type {
  Delivery,
  Difficulty,
  Forward,
  Hop,
  ImageKind,
  Incident,
  Issue,
  Line,
  NetChoice,
  Order,
  Probe,
  Result,
  Save,
  Server,
  Speed,
  Ticket,
  Vm,
} from "./types";

const SOFT = new Set<Issue>(["upload_shared", "noisy"]);
const PING_SKIP = new Set<Issue>(["mtu", "port25", "upload_shared", "noisy", "wrong_image", "undersized"]);

export function pingOk(issues: Issue[]): boolean {
  return !issues.some((i) => !PING_SKIP.has(i));
}

export function serviceOk(issues: Issue[]): boolean {
  return !issues.some((i) => !SOFT.has(i));
}

export function primaryIssue(issues: Issue[]): Issue | null {
  if (issues.length === 0) return null;
  return issues.find((i) => !SOFT.has(i)) ?? issues[0] ?? null;
}

export function hasTalent(s: Save, id: string): boolean {
  return s.talents.includes(id);
}

export function dayIndex(minute: number): number {
  return Math.floor(minute / 1440) - Math.floor(EPOCH_MINUTE / 1440);
}

export function xpToReach(level: number): number {
  let total = 0;
  for (let n = 2; n <= level; n++) total += Math.round(150 * (n - 1) ** 1.7);
  return total;
}

export function mrr(s: Save): number {
  return s.deliveries.filter((d) => d.active).reduce((a, d) => a + d.monthlyCents, 0);
}

export function monthlyCost(s: Save): number {
  const watts = s.breakerTripped ? 0 : s.env.watts;
  const power = Math.round((watts / 1000) * 24 * 30 * CENT_PER_KWH);
  const lines = s.lines.filter((l) => l.status === "active").reduce((a, l) => a + l.monthlyCents, 0);
  return power + lines;
}

export function hostUse(s: Save, id: string): { cpu: number; ram: number; disk: number } {
  const vms = s.vms.filter((v) => v.hostId === id && v.status !== "stopped");
  return {
    cpu: vms.reduce((a, v) => a + v.vcpu, 0),
    ram: 512 + vms.reduce((a, v) => a + v.ramMb, 0),
    disk: 8 + vms.reduce((a, v) => a + v.diskGb, 0),
  };
}

function ok(): Result {
  return { ok: true };
}
function fail(error: string): Result {
  return { ok: false, error };
}

function rng(s: Save): number {
  let x = s.rng | 0;
  x ^= x << 13;
  x ^= x >>> 17;
  x ^= x << 5;
  s.rng = x >>> 0;
  if (s.rng === 0) s.rng = 1;
  return s.rng / 4294967296;
}

function nid(s: Save, p: string): string {
  s.seq += 1;
  return `${p}-${s.seq}`;
}

function notify(s: Save, text: string, level: "info" | "warn" | "bad" = "info"): void {
  s.alerts.unshift({ id: nid(s, "al"), text, level, minute: s.minute, read: false });
  s.alerts = s.alerts.slice(0, 36);
  s.log.unshift({ m: s.minute, text, level });
  s.log = s.log.slice(0, 80);
  if (level === "bad" && s.autoSlow && s.speed > 1) s.speed = 1;
}

function bump(s: Save, key: string): void {
  const n = (s.knowhow[key] ?? 0) + 1;
  s.knowhow[key] = n;
  if (n === 5) {
    notify(
      s,
      `Savoir-faire : ${KNOW_LABEL[key] ?? key}. Cinq fois à la main. L'automatisation viendra après le garage.`,
      "info",
    );
  }
}

function grantXp(s: Save, amount: number): void {
  if (amount > 0) s.xp += Math.round(amount);
}

function repLoss(s: Save, n: number): number {
  if (hasTalent(s, "cli-2")) return Math.max(1, Math.round(n * 0.66));
  return n;
}

export function ipv4ToInt(ip: string): number | null {
  const p = ip.split(".");
  if (p.length !== 4) return null;
  let n = 0;
  for (const part of p) {
    if (!/^\d{1,3}$/.test(part)) return null;
    const v = Number(part);
    if (v > 255) return null;
    n = (n << 8) + v;
  }
  return n >>> 0;
}

export function inCidr(ip: string, base: string, prefix: number): boolean {
  const a = ipv4ToInt(ip);
  const b = ipv4ToInt(base);
  if (a === null || b === null || prefix < 0 || prefix > 32) return false;
  const mask = prefix === 0 ? 0 : prefix === 32 ? 0xffffffff : (~0 << (32 - prefix)) >>> 0;
  return (a & mask) === (b & mask);
}

export function parsePrefix(text: string): number | null {
  const t = text.trim();
  if (t.startsWith("/")) {
    const n = Number(t.slice(1));
    return Number.isInteger(n) && n >= 0 && n <= 32 ? n : null;
  }
  const n = ipv4ToInt(t);
  if (n === null) return null;
  let bits = 0;
  let zero = false;
  for (let i = 31; i >= 0; i--) {
    const bit = (n >>> i) & 1;
    if (bit) {
      if (zero) return null;
      bits += 1;
    } else zero = true;
  }
  return bits;
}

function taken(s: Save): string[] {
  const ips: string[] = [LAN_GW];
  for (const srv of s.servers) if (srv.ip) ips.push(srv.ip);
  for (const vm of s.vms) if (vm.ip) ips.push(vm.ip);
  return ips;
}

interface Loc {
  kind: "lan" | "block" | "v6";
  gateway: string;
  prefix: number;
  lineId: string;
  usable: boolean;
  mtu: number;
  port25: boolean;
}

function locate(s: Save, ip: string): Loc | null {
  if (!ip) return null;
  if (ip.includes(":")) {
    const line = s.lines.find((l) => l.kind === "ftth");
    if (!ip.startsWith(V6_PREFIX) || !line) return null;
    return { kind: "v6", gateway: V6_GW, prefix: 64, lineId: line.id, usable: true, mtu: 1500, port25: false };
  }
  if (inCidr(ip, LAN_BASE, 24)) {
    const line = s.lines.find((l) => l.kind === "ftth");
    if (!line) return null;
    const last = Number(ip.split(".")[3]);
    const usable = last >= 2 && last <= 254 && ip !== LAN_GW;
    return { kind: "lan", gateway: LAN_GW, prefix: 24, lineId: line.id, usable, mtu: 1500, port25: false };
  }
  for (const line of s.lines) {
    if (!line.blockBase) continue;
    if (inCidr(ip, line.blockBase, line.prefix)) {
      return {
        kind: "block",
        gateway: line.gateway,
        prefix: line.prefix,
        lineId: line.id,
        usable: line.usable.includes(ip),
        mtu: line.mtu,
        port25: line.port25,
      };
    }
  }
  return null;
}

export function edgeUp(s: Save, lineId: string): boolean {
  if (s.breakerTripped) return false;
  const line = s.lines.find((l) => l.id === lineId);
  if (!line || line.status !== "active") return false;
  if (s.minute < line.downUntil) return false;
  if (!s.boxBridged) return true;
  return s.router.racked && s.router.powered && s.router.lan && s.router.wan.includes(lineId);
}

export function connectedWatts(s: Save): number {
  let w = 18;
  if (s.router.racked && s.router.powered) w += 28;
  if (s.ac.owned && s.ac.on) w += 800;
  for (const srv of s.servers) {
    if (!srv.powered || srv.uStart === null) continue;
    let dw = srv.watts;
    if (s.mods.efficient) dw *= 0.92;
    const inrush = s.minute < srv.inrushUntil && !hasTalent(s, "pwr-3") && !s.mods.sequence;
    if (inrush) dw *= 1.45;
    w += dw;
  }
  return Math.round(w);
}

function outdoor(s: Save): number {
  const day = Math.floor(s.minute / 1440);
  const hod = (s.minute % 1440) / 60;
  const doy = day % 360;
  const seasonal = 11 + 13 * Math.sin(((doy - 80) / 360) * Math.PI * 2);
  const diurnal = 5.5 * Math.sin(((hod - 9) / 24) * Math.PI * 2);
  let t = seasonal + diurnal;
  if (s.heatUntil > s.minute && s.did.heatStarted && !s.did.heatResolved) t += 8;
  return t;
}

function derive(s: Save): void {
  const out = outdoor(s);
  const watts = connectedWatts(s);
  let indoor = out + watts * 0.022;
  if (s.ac.owned && s.ac.on) indoor -= 11;
  if (s.ac.owned && s.ac.on && s.mods.climContract) indoor -= 3;
  if (s.mods.extractor) indoor -= 2;
  s.env.outdoor = Math.round(out * 10) / 10;
  s.env.indoor = Math.round(indoor * 10) / 10;
  s.env.watts = watts;
  s.env.throttle = indoor >= 37 ? 0.6 : indoor >= 34 ? 0.85 : 1;
}

function netIssues(
  s: Save,
  ip: string,
  prefix: number,
  gateway: string,
  defaultRoute: boolean,
  mtu: number,
  port: number,
  mail: boolean,
  image: ImageKind | null,
  v4required: boolean,
): Issue[] {
  const issues: Issue[] = [];
  if (!ip) return ["no_ip"];
  if (taken(s).filter((x) => x === ip).length > 1) issues.push("ip_conflict");
  const loc = locate(s, ip);
  if (!loc || !loc.usable) {
    issues.push("ip_unknown");
    return issues;
  }
  if (loc.kind === "v6") {
    if (!s.boxIpv6) issues.push("ipv6_off");
    if (gateway !== V6_GW) issues.push("bad_gateway");
    if (v4required) issues.push("needs_v4");
  } else if (gateway !== loc.gateway || prefix !== loc.prefix) {
    issues.push("bad_gateway");
  }
  if (!defaultRoute) issues.push("no_route");
  if (loc.kind === "lan") {
    const fw = s.forwards.find((f) => f.destIp === ip && f.destPort === port);
    if (!fw) issues.push("no_forward");
    else if (!edgeUp(s, fw.lineId)) issues.push("line_down");
    if (mail) issues.push("port25");
    if (image === "game" && s.uploadUntil > s.minute) issues.push("upload_shared");
  } else if (loc.kind === "block") {
    const line = s.lines.find((l) => l.id === loc.lineId);
    if (!line || !edgeUp(s, line.id)) issues.push("line_down");
    if (line && !line.routed) issues.push("not_routed");
    if (mail && line && !line.port25) issues.push("port25");
    if (mtu > loc.mtu) issues.push("mtu");
    if (image === "game" && s.uploadUntil > s.minute && line && (line.kind === "ftth" || line.kind === "ftth2")) {
      issues.push("upload_shared");
    }
  } else {
    const line = s.lines.find((l) => l.kind === "ftth");
    if (!line || !edgeUp(s, line.id)) issues.push("line_down");
  }
  return issues;
}

export function diagnoseHost(s: Save, id: string): Issue[] {
  if (s.breakerTripped) return ["breaker"];
  const srv = s.servers.find((sv) => sv.id === id);
  if (!srv) return ["host_down"];
  const issues: Issue[] = [];
  if (srv.diskDead) issues.push("disk_dead");
  if (!srv.powered) issues.push("host_down");
  issues.push(
    ...netIssues(s, srv.ip, srv.prefix, srv.gateway, srv.defaultRoute, srv.mtu, srv.servicePort, false, null, false),
  );
  return issues;
}

function orderOf(s: Save, vm: Vm): Order | undefined {
  return s.orders.find((o) => o.id === vm.orderId);
}

export function diagnoseVm(s: Save, vm: Vm, order?: Order | null): Issue[] {
  if (s.breakerTripped) return ["breaker"];
  const host = s.servers.find((sv) => sv.id === vm.hostId);
  const issues: Issue[] = [];
  if (!host) return ["host_down"];
  if (host.diskDead) issues.push("disk_dead");
  if (!host.powered) issues.push("host_down");
  if (!host.hypervisor) issues.push("no_hypervisor");
  if (vm.status !== "running") issues.push("vm_off");
  const ord = order === undefined ? orderOf(s, vm) : order ?? undefined;
  if (ord && (ord.status === "open" || ord.status === "delivered")) {
    if (vm.image !== ord.image) issues.push("wrong_image");
    if (vm.vcpu < ord.vcpu || vm.ramMb < ord.ramMb || vm.diskGb < ord.diskGb) issues.push("undersized");
  }
  const mail = (ord?.image ?? vm.image) === "mail";
  const needs = ord?.needsV4 ?? false;
  issues.push(...netIssues(s, vm.ip, vm.prefix, vm.gateway, vm.defaultRoute, vm.mtu, vm.port, mail, vm.image, needs));
  if (hostUse(s, host.id).cpu > host.cpu) issues.push("noisy");
  return issues;
}

function hopDetail(issues: Issue[], key: Issue, bad: string, good: string): string {
  return issues.includes(key) ? bad : good;
}

export function probeHost(s: Save, id: string): Probe {
  const srv = s.servers.find((sv) => sv.id === id);
  const issues = diagnoseHost(s, id);
  return finishProbe(s, issues, srv?.mtu ?? 1500, srv?.ip ?? "");
}

export function probeVm(s: Save, id: string, order?: Order | null): Probe {
  const vm = s.vms.find((v) => v.id === id);
  if (!vm) return finishProbe(s, ["vm_off"], 1500, "");
  const issues = diagnoseVm(s, vm, order);
  return finishProbe(s, issues, vm.mtu, vm.ip);
}

function finishProbe(s: Save, issues: Issue[], mtu: number, ip: string): Probe {
  const loc = ip ? locate(s, ip) : null;
  let mtuNote = issues.includes("mtu") ? "Les gros paquets se perdent." : "Les gros paquets passent.";
  if (issues.includes("mtu") && hasTalent(s, "net-3")) {
    mtuNote = `MTU machine ${mtu}, lien ${loc?.mtu ?? "?"}. Descends la machine au MTU du lien.`;
  }
  const has = (i: Issue) => issues.includes(i);
  const hops: Hop[] = [
    {
      layer: "L1",
      name: "Courant",
      ok: !has("breaker"),
      detail: has("breaker") ? "Disjoncteur ouvert. La box est coupée aussi." : "Le tableau tient.",
    },
    {
      layer: "L1",
      name: "Machine",
      ok: !has("disk_dead") && !has("host_down"),
      detail: has("disk_dead") ? "Le disque est mort." : has("host_down") ? "L'hôte est éteint." : "L'hôte répond.",
    },
    {
      layer: "L2",
      name: "Service",
      ok: !has("no_hypervisor") && !has("vm_off") && !has("wrong_image") && !has("undersized"),
      detail: has("wrong_image")
        ? "Mauvaise image."
        : has("undersized")
          ? "Plus petit que le devis."
          : has("vm_off")
            ? "La VM n'écoute pas."
            : has("no_hypervisor")
              ? "Pas d'hyperviseur."
              : "Le service est là.",
    },
    {
      layer: "L3",
      name: "Adresse",
      ok: !has("no_ip") && !has("ip_conflict") && !has("ip_unknown") && !has("ipv6_off") && !has("needs_v4"),
      detail: has("ip_conflict")
        ? "Adresse en double."
        : has("needs_v4")
          ? "Le client voulait de l'IPv4."
          : has("ipv6_off")
            ? "IPv6 pas activé sur la box."
            : has("ip_unknown")
              ? "Adresse hors de tes réseaux."
              : has("no_ip")
                ? "Pas d'adresse."
                : ip || "Adresse posée.",
    },
    {
      layer: "L3",
      name: "Passerelle",
      ok: !has("bad_gateway"),
      detail: hopDetail(issues, "bad_gateway", "Passerelle fausse ou hors masque.", "Passerelle cohérente."),
    },
    {
      layer: "Routage",
      name: "Route",
      ok: !has("no_route") && !has("not_routed"),
      detail: has("not_routed") ? "Le bloc n'est pas routé vers le LAN." : has("no_route") ? "Pas de route par défaut." : "Le retour sort.",
    },
    {
      layer: "Politique",
      name: "Entrée",
      ok: !has("no_forward") && !has("line_down") && !has("port25"),
      detail: has("port25")
        ? "Port 25 filtré par le FAI grand public."
        : has("no_forward")
          ? "Pas de redirection vers cette adresse."
          : has("line_down")
            ? "La sortie utilisée est coupée."
            : "Le chemin entre.",
    },
    { layer: "Politique", name: "MTU", ok: !has("mtu"), detail: mtuNote },
  ];
  const ping = pingOk(issues);
  const service = serviceOk(issues);
  return {
    issues,
    hops,
    ping,
    service,
    big: ping && !has("mtu"),
    note: has("upload_shared")
      ? "Le service répond, l'upload de la box est saturé."
      : has("noisy")
        ? "Trop de vCPU pour les cœurs réels."
        : service
          ? "Joignable depuis Internet."
          : ping
            ? "Le ping passe, le service non."
            : "Injoignable.",
  };
}

function freeLan(s: Save): string | null {
  const used = new Set(taken(s));
  for (let i = 10; i < 220; i++) {
    const ip = `192.168.1.${i}`;
    if (!used.has(ip)) return ip;
  }
  return null;
}

function freeV6(s: Save): string {
  const used = new Set(taken(s));
  for (let i = 10; i < 220; i++) {
    const ip = `${V6_PREFIX}${i}`;
    if (!used.has(ip)) return ip;
  }
  return `${V6_PREFIX}250`;
}

export function netChoices(s: Save, needsV4: boolean): NetChoice[] {
  const out: NetChoice[] = [];
  const lan = freeLan(s);
  if (lan) {
    out.push({
      id: "lan",
      title: `NAT · ${lan}`,
      detail: "LAN de la box, passerelle 192.168.1.1. Invisible depuis Internet sans redirection. Préfixe mal vu.",
      warn: false,
      ip: lan,
      prefix: 24,
      gateway: LAN_GW,
      mtu: 1500,
      defaultRoute: true,
      v6: false,
    });
  }
  if (s.boxIpv6) {
    const ip = freeV6(s);
    out.push({
      id: "v6",
      title: `IPv6 · ${ip}`,
      detail: needsV4
        ? "Ce client exige de l'IPv4. Livrer en v6 seul ouvrira un ticket."
        : "Des milliers d'adresses. Beaucoup de clients refusent une offre sans v4.",
      warn: needsV4,
      ip,
      prefix: 64,
      gateway: V6_GW,
      mtu: 1500,
      defaultRoute: true,
      v6: true,
    });
  }
  for (const line of s.lines) {
    if (!line.blockBase || line.status !== "active") continue;
    const used = new Set(taken(s));
    const ip = line.usable.find((candidate) => !used.has(candidate));
    if (!ip) continue;
    out.push({
      id: `blk-${line.id}`,
      title: `${line.name} · ${ip}`,
      detail:
        line.mtu < 1500
          ? `Tunnel, MTU ${line.mtu}. La route du bloc doit être posée. Port 25 ouvert. Réputation ${line.prefixRep}.`
          : `Adresse publique. Sans route du bloc, elle n'existe pas pour Internet. Port 25 ${line.port25 ? "ouvert" : "bloqué"}. Réputation ${line.prefixRep}.`,
      warn: !line.routed,
      ip,
      prefix: line.prefix,
      gateway: line.gateway,
      mtu: line.mtu,
      defaultRoute: true,
      v6: false,
    });
  }
  return out;
}

function machineOf(s: Save, kind: "vm" | "host", id: string): Vm | Server | undefined {
  return kind === "vm" ? s.vms.find((v) => v.id === id) : s.servers.find((sv) => sv.id === id);
}

export function applyChoice(s: Save, kind: "vm" | "host", id: string, choiceId: string, needsV4: boolean): Result {
  const choice = netChoices(s, needsV4).find((c) => c.id === choiceId);
  if (!choice || !choice.ip) return fail("Cette option n'est pas disponible.");
  const obj = machineOf(s, kind, id);
  if (!obj) return fail("Machine introuvable.");
  obj.ip = choice.ip;
  obj.prefix = choice.prefix;
  obj.gateway = choice.gateway;
  obj.mtu = choice.mtu;
  obj.defaultRoute = choice.defaultRoute;
  if (kind === "host") bump(s, "host_net");
  return done(s);
}

export function applyManual(
  s: Save,
  kind: "vm" | "host",
  id: string,
  fields: { ip: string; mask: string; gateway: string; mtu: number; defaultRoute: boolean },
): Result {
  const obj = machineOf(s, kind, id);
  if (!obj) return fail("Machine introuvable.");
  const ip = fields.ip.trim();
  if (!ip) return fail("Adresse vide.");
  const v6 = ip.includes(":");
  if (!v6 && ipv4ToInt(ip) === null) return fail("Adresse IPv4 illisible.");
  let prefix = 64;
  if (!v6) {
    const p = parsePrefix(fields.mask.trim() || "/24");
    if (p === null) return fail("Masque illisible. /24 ou 255.255.255.0.");
    prefix = p;
  }
  obj.ip = ip;
  obj.prefix = prefix;
  obj.gateway = fields.gateway.trim();
  obj.mtu = Math.max(576, Math.min(9000, Math.round(fields.mtu || 1500)));
  obj.defaultRoute = fields.defaultRoute;
  if (kind === "host") bump(s, "host_net");
  return done(s);
}

function occupied(s: Save): { start: number; u: number; id: string }[] {
  const list: { start: number; u: number; id: string }[] = [];
  for (const srv of s.servers) if (srv.uStart) list.push({ start: srv.uStart, u: srv.u, id: srv.id });
  if (s.router.racked && s.router.uStart) list.push({ start: s.router.uStart, u: 1, id: "router" });
  return list;
}

export function rangeFree(s: Save, start: number, u: number): boolean {
  if (start < 1 || start + u - 1 > RACK_U) return false;
  for (const o of occupied(s)) {
    const a2 = start + u - 1;
    const b2 = o.start + o.u - 1;
    if (start <= b2 && o.start <= a2) return false;
  }
  return true;
}

function makeServer(s: Save, cat: CatalogItem, uStart: number | null, name: string, wear: number, sell: number): Server {
  return {
    id: nid(s, "srv"),
    name,
    catalogId: cat.id,
    condition: cat.condition ?? "used",
    cpu: cat.cpu ?? 2,
    ramMb: cat.ramMb ?? 4096,
    diskGb: cat.diskGb ?? 240,
    diskKind: cat.diskKind ?? "ssd-consumer",
    wear,
    watts: cat.watts ?? 100,
    u: cat.u ?? 1,
    uStart,
    powered: false,
    hypervisor: false,
    hyperReadyAt: null,
    ip: "",
    prefix: 24,
    gateway: "",
    defaultRoute: false,
    mtu: 1500,
    diskDead: false,
    inrushUntil: 0,
    backedUp: false,
    backupReadyAt: null,
    mirror: false,
    burned: false,
    burnUntil: null,
    ageDays: cat.condition === "used" ? 900 : 0,
    warrantyDays: cat.warrantyDays ?? 0,
    sellCents: sell,
    smartSent: false,
    servicePort: 22,
  };
}

function blankDid(): Save["did"] {
  return {
    power: false,
    tested: false,
    hostReach: false,
    vmReach: false,
    era: false,
    eraSeen: false,
    heatAnnounced: false,
    heatStarted: false,
    heatResolved: false,
    heatFailed: false,
    upload: false,
    box: false,
    warned80: false,
    failShifted: false,
    cleanBillDay: 0,
  };
}

export function createGame(opts: { name: string; difficulty: Difficulty; guided: boolean; seed?: number }): Save {
  const seed = opts.seed && opts.seed > 0 ? opts.seed : Math.floor(Math.random() * 1_000_000_000) + 1;
  const s = {
    version: 1,
    started: true,
    name: opts.name.trim() || "Atelier Nord",
    difficulty: opts.difficulty,
    guided: opts.guided,
    autoSlow: true,
    speed: 1 as Speed,
    seed,
    rng: seed,
    seq: 10,
    minute: EPOCH_MINUTE,
    cash: 50000,
    xp: 0,
    level: 1,
    talentPoints: 0,
    talents: [],
    reputation: 46,
    techDebt: 2,
    knowhow: {},
    checklistHides: 0,
    lastSnapDay: -1,
    chantierUntil: 0,
    servers: [],
    vms: [],
    forwards: [],
    lines: [] as Line[],
    orders: [],
    deliveries: [],
    tickets: [],
    pending: [],
    purchases: [],
    stock: [],
    incidents: [],
    alerts: [],
    log: [],
    mods: {
      extractor: false,
      climContract: false,
      sequence: false,
      efficient: false,
      weeklySmart: false,
      ups: false,
      fastReboot: false,
      fastRestore: false,
    },
    did: blankDid(),
    stats: { delivers: 0, cleanDelivers: 0, ticketsClosed: 0, ticketsBotched: 0, revenueCents: 0, refused: 0 },
    env: { watts: 18, indoor: 22, outdoor: 22, throttle: 1 },
    boxIpv6: false,
    boxBridged: false,
    breakerTripped: false,
    rebootReadyAt: null,
    router: { owned: false, racked: false, uStart: null, powered: false, wan: [], lan: false, nat: false },
    ac: { owned: false, on: false },
    probeWired: false,
    backupWired: false,
    diskJob: null,
    nextOrderAt: EPOCH_MINUTE + 22 * 60,
    uploadUntil: 0,
    heatUntil: 0,
    cashHistory: [50000],
    tempHistory: [],
    events: { thermalLatch: false },
  } as Save;

  s.lines.push({
    id: "line-ftth",
    kind: "ftth",
    name: "Box du salon",
    status: "active",
    monthlyCents: 0,
    downUntil: 0,
    publicIp: BOX_IP,
    blockBase: "",
    prefix: 32,
    gateway: LAN_GW,
    usable: [],
    prefixRep: 28,
    mtu: 1500,
    port25: false,
    routed: false,
    role: "primary",
  });

  const used = CATALOG.find((c) => c.id === "srv-used")!;
  const a = makeServer(s, used, 1, "occas-01", 0.5, 4000);
  a.cpu = 4;
  a.ramMb = 8192;
  a.diskGb = 240;
  a.watts = 110;
  a.u = 2;
  a.diskKind = "ssd-consumer";
  const b = makeServer(s, used, 3, "occas-02", 0.28, 3000);
  b.cpu = 2;
  b.ramMb = 4096;
  b.diskGb = 500;
  b.watts = 85;
  b.u = 2;
  b.diskKind = "hdd";
  b.catalogId = "srv-used";
  s.servers.push(a, b);
  pushOrder(s, TEMPLATES[0]!, "Boulangerie Martin");
  notify(s, "Le garage est à toi. 500 €, deux machines d'occasion, la box du salon. Une commande attend.", "info");
  touch(s);
  return s;
}

function pushOrder(s: Save, tpl: OrderTemplate, client?: string): void {
  const used = new Set([
    ...s.orders.filter((o) => o.status === "open").map((o) => o.client),
    ...s.deliveries.filter((d) => d.active).map((d) => d.client),
  ]);
  let name = client ?? "";
  if (!name) {
    const pool = CLIENTS.filter((c) => !used.has(c));
    name = pool[Math.floor(rng(s) * pool.length)] ?? `Client ${s.seq}`;
  }
  const sla = s.difficulty === "calm" ? 1.25 : s.difficulty === "oncall" ? 0.8 : 1;
  s.orders.unshift({
    id: nid(s, "ord"),
    templateId: tpl.id,
    client: name,
    title: tpl.title,
    blurb: tpl.blurb,
    setupCents: tpl.setupCents,
    monthlyCents: tpl.monthlyCents,
    vcpu: tpl.vcpu,
    ramMb: tpl.ramMb,
    diskGb: tpl.diskGb,
    port: tpl.port,
    image: tpl.image,
    needsV4: tpl.needsV4,
    placedAt: s.minute,
    dueAt: s.minute + Math.round(tpl.slaHours * sla * 60),
    status: "open",
    xp: tpl.xp,
    probed: false,
  });
  notify(s, `Commande : ${name} — ${tpl.title}.`, "info");
}

function done(s: Save, r: Result = ok()): Result {
  if (r.ok) touch(s);
  return r;
}

export function setSpeed(s: Save, speed: Speed): Result {
  s.speed = speed;
  return ok();
}
export function setGuided(s: Save, guided: boolean): Result {
  s.guided = guided;
  return ok();
}
export function setAutoSlow(s: Save, on: boolean): Result {
  s.autoSlow = on;
  return ok();
}
export function hideChecklist(s: Save): Result {
  s.checklistHides += 1;
  return ok();
}
export function readAlerts(s: Save): Result {
  for (const a of s.alerts) a.read = true;
  return ok();
}
export function seeEra(s: Save): Result {
  s.did.eraSeen = true;
  return ok();
}

export function powerServer(s: Save, id: string, on: boolean): Result {
  const srv = s.servers.find((sv) => sv.id === id);
  if (!srv || srv.uStart === null) return fail("Cette machine n'est pas sur l'étagère.");
  if (on && s.breakerTripped) return fail("Disjoncteur ouvert. Baisse la charge, puis réarme.");
  if (on && srv.diskDead) return fail("Disque mort. Remplace-le avant d'allumer.");
  if (s.diskJob?.serverId === id) return fail("Remplacement de disque en cours.");
  srv.powered = on;
  if (on) {
    srv.inrushUntil = s.minute + 2;
    s.did.power = true;
    bump(s, "power");
  }
  return done(s);
}

export function installHyper(s: Save, id: string): Result {
  const srv = s.servers.find((sv) => sv.id === id);
  if (!srv) return fail("Serveur introuvable.");
  if (!srv.powered) return fail("Allume le serveur d'abord.");
  if (srv.diskDead) return fail("Disque mort.");
  if (srv.hypervisor) return fail("Déjà installé.");
  if (srv.hyperReadyAt) return fail("Installation déjà en cours.");
  const mins = hasTalent(s, "sys-1") ? 10 : 40;
  srv.hyperReadyAt = s.minute + mins;
  notify(s, `Hyperviseur en cours sur ${srv.name}. ${mins} min de jeu.`, "info");
  return done(s);
}

export function renameServer(s: Save, id: string, name: string): Result {
  const srv = s.servers.find((sv) => sv.id === id);
  if (!srv) return fail("Serveur introuvable.");
  const n = name.trim().slice(0, 24);
  if (n.length < 2) return fail("Nom trop court.");
  srv.name = n;
  return done(s);
}

export function createVm(
  s: Save,
  spec: {
    hostId: string;
    name: string;
    vcpu: number;
    ramMb: number;
    diskGb: number;
    image: ImageKind;
    port: number;
    oversell: boolean;
  },
): Result {
  const host = s.servers.find((sv) => sv.id === spec.hostId);
  if (!host) return fail("Hôte introuvable.");
  if (!host.hypervisor) return fail("Pas d'hyperviseur sur cet hôte.");
  if (!host.powered || host.diskDead) return fail("L'hôte n'est pas en état de recevoir une VM.");
  if (host.burnUntil && host.burnUntil > s.minute) return fail("Burn-in en cours : pas de client sur cette machine.");
  const use = hostUse(s, host.id);
  if (use.ram + spec.ramMb > host.ramMb) return fail("RAM insuffisante. L'hyperviseur garde 512 Mo.");
  if (use.disk + spec.diskGb > host.diskGb) return fail("Disque insuffisant.");
  const cpuAfter = use.cpu + spec.vcpu;
  if (cpuAfter > host.cpu && !spec.oversell) return fail("Pas assez de cœurs. Surallouer est un raccourci, à assumer.");
  if (cpuAfter > host.cpu * 2) return fail("Même en surallouant, les cœurs ne suivent pas.");
  if (cpuAfter > host.cpu) s.techDebt += 4;
  const mins = hasTalent(s, "sys-1") ? 5 : 15;
  s.vms.push({
    id: nid(s, "vm"),
    name: spec.name.trim().slice(0, 24) || "vm",
    hostId: host.id,
    orderId: null,
    vcpu: spec.vcpu,
    ramMb: spec.ramMb,
    diskGb: spec.diskGb,
    image: spec.image,
    status: "creating",
    readyAt: s.minute + mins,
    ip: "",
    prefix: 24,
    gateway: "",
    defaultRoute: false,
    mtu: 1500,
    port: spec.port,
    snap: null,
  });
  notify(s, `VM en création sur ${host.name}. ${mins} min.`, "info");
  return done(s);
}

export function setVmRun(s: Save, id: string, running: boolean): Result {
  const vm = s.vms.find((v) => v.id === id);
  if (!vm) return fail("VM introuvable.");
  if (vm.status === "creating") return fail("Elle n'a pas fini de s'installer.");
  vm.status = running ? "running" : "stopped";
  return done(s);
}

export function deleteVm(s: Save, id: string): Result {
  if (s.deliveries.some((d) => d.active && d.vmId === id)) return fail("Un client tourne encore dessus.");
  s.vms = s.vms.filter((v) => v.id !== id);
  return done(s);
}

export function addForward(s: Save, spec: { lineId: string; extPort: number; destIp: string; destPort: number }): Result {
  if (!s.lines.some((l) => l.id === spec.lineId)) return fail("Ligne inconnue.");
  if (spec.extPort < 1 || spec.extPort > 65535 || spec.destPort < 1 || spec.destPort > 65535) return fail("Port invalide.");
  if (!spec.destIp) return fail("Pas d'adresse de destination.");
  if (s.forwards.some((f) => f.lineId === spec.lineId && f.extPort === spec.extPort)) {
    return fail("Ce port externe est déjà pris sur cette ligne.");
  }
  s.forwards.push({ id: nid(s, "fw"), ...spec });
  bump(s, "forward");
  return done(s);
}

export function removeForward(s: Save, id: string): Result {
  s.forwards = s.forwards.filter((f) => f.id !== id);
  return done(s);
}

export function shiftForwards(s: Save, lineId: string): Result {
  const line = s.lines.find((l) => l.id === lineId && l.status === "active");
  if (!line) return fail("Cette ligne n'est pas en service.");
  if (s.forwards.length === 0) return fail("Aucune redirection.");
  for (const f of s.forwards) f.lineId = lineId;
  notify(s, `Redirections basculées sur ${line.name}.`, "info");
  return done(s);
}

export function deliver(s: Save, orderId: string, vmId: string, sawTest: boolean): Result {
  const order = s.orders.find((o) => o.id === orderId);
  if (!order || order.status !== "open") return fail("Cette commande n'est plus ouverte.");
  const vm = s.vms.find((v) => v.id === vmId);
  if (!vm || vm.status !== "running") return fail("Il faut une VM en marche, installation terminée.");
  if (s.deliveries.some((d) => d.active && d.vmId === vm.id)) return fail("Cette VM a déjà un client.");
  const issues = diagnoseVm(s, vm, order);
  const good = serviceOk(issues);
  if (!good && hasTalent(s, "sys-2") && !sawTest) {
    return fail("Recette : ouvre le test avant de livrer un service qui ne répond pas.");
  }
  const delivery: Delivery = {
    id: nid(s, "dl"),
    orderId: order.id,
    vmId: vm.id,
    client: order.client,
    title: order.title,
    monthlyCents: order.monthlyCents,
    satisfaction: good ? 86 : 58,
    unhappySince: 0,
    active: true,
    credited: false,
  };
  vm.orderId = order.id;
  order.status = "delivered";
  s.deliveries.unshift(delivery);
  s.cash += order.setupCents;
  s.stats.revenueCents += order.setupCents;
  s.stats.delivers += 1;
  if (good) {
    s.stats.cleanDelivers += 1;
    s.reputation += sawTest ? 3 : 2;
    s.techDebt = Math.max(0, s.techDebt - 1);
    const bonus = sawTest && hasTalent(s, "sys-2") ? 15 : 0;
    grantXp(s, order.xp + bonus);
    notify(s, `${order.client} est en ligne.`, "info");
  } else {
    s.reputation -= repLoss(s, 3);
    s.techDebt += 6;
    grantXp(s, 8);
    const wait = 8 + Math.floor(rng(s) * 20);
    s.pending.push({ id: nid(s, "pend"), at: s.minute + wait, deliveryId: delivery.id, vmId: vm.id });
    notify(s, `${order.client} a reçu les accès. Le service n'est pas vert : un ticket peut suivre.`, "warn");
  }
  bump(s, "deliver");
  return done(s);
}

export function refuseOrder(s: Save, id: string): Result {
  if (!hasTalent(s, "biz-2")) return fail("Sans le talent Refuser, tu laisses expirer — ou tu livres.");
  const order = s.orders.find((o) => o.id === id);
  if (!order || order.status !== "open") return fail("Commande introuvable.");
  order.status = "refused";
  s.stats.refused += 1;
  notify(s, `${order.client} : commande déclinée, sans pénalité.`, "info");
  return done(s);
}

export function markTested(s: Save): Result {
  s.did.tested = true;
  bump(s, "test");
  return done(s);
}

export function markOrderTested(s: Save, orderId: string): Result {
  const order = s.orders.find((o) => o.id === orderId);
  if (!order) return fail("Commande introuvable.");
  s.did.tested = true;
  if (!order.probed) {
    order.probed = true;
    bump(s, "test");
  }
  return done(s);
}

function slaBase(issue: Issue): number {
  if (issue === "breaker" || issue === "line_down") return 90;
  if (issue === "disk_dead") return 240;
  if (issue === "port25" || issue === "mtu") return 300;
  if (issue === "upload_shared") return 180;
  return 150;
}

function openTicket(s: Save, delivery: Delivery, vm: Vm, issue: Issue): void {
  if (s.tickets.some((t) => t.deliveryId === delivery.id && t.status === "open")) return;
  const base = slaBase(issue);
  const ticket: Ticket = {
    id: nid(s, "tk"),
    deliveryId: delivery.id,
    vmId: vm.id,
    client: delivery.client,
    issue,
    openedAt: s.minute,
    slaMinutes: Math.round(base * (s.difficulty === "calm" ? 1.35 : s.difficulty === "oncall" ? 0.75 : 1)),
    status: "open",
    help: 0,
    breached: false,
    expert: false,
  };
  s.tickets.unshift(ticket);
  s.reputation -= repLoss(s, 2);
  notify(s, `Ticket de ${delivery.client}.`, "warn");
}

export function consultHelp(s: Save, id: string, level: 2 | 3): Result {
  const t = s.tickets.find((tk) => tk.id === id && tk.status === "open");
  if (!t) return fail("Ticket déjà clos.");
  if (level > t.help) t.help = level;
  return done(s);
}

export function closeTicket(s: Save, id: string, force: boolean): Result {
  const t = s.tickets.find((tk) => tk.id === id);
  if (!t || t.status !== "open") return fail("Ticket déjà clos.");
  const vm = s.vms.find((v) => v.id === t.vmId);
  const issues = vm ? diagnoseVm(s, vm) : (["vm_off"] as Issue[]);
  const still = issues.includes(t.issue) || (!serviceOk(issues) && !SOFT.has(t.issue));
  if (still) {
    if (!force) return fail("Ce n'est pas réglé. Forcer rouvre le ticket et double la perte de réputation.");
    s.reputation -= repLoss(s, 8);
    s.techDebt += 6;
    s.stats.ticketsBotched += 1;
    notify(s, `${t.client} rouvre. La correction n'était pas réelle.`, "bad");
    return done(s);
  }
  t.status = "closed";
  let xp = 25;
  if (t.help >= 3) xp = Math.round(xp * 0.5);
  else if (t.help >= 2) xp = Math.round(xp * 0.85);
  if (t.breached) xp = Math.round(xp * 0.7);
  grantXp(s, xp);
  s.stats.ticketsClosed += 1;
  s.reputation += hasTalent(s, "cli-1") ? 3 : 2;
  const d = s.deliveries.find((dl) => dl.id === t.deliveryId);
  if (d) d.satisfaction = Math.min(100, d.satisfaction + 8);
  bump(s, "ticket");
  notify(s, `Ticket clos : ${t.client}.`, "info");
  return done(s);
}

function applyExpert(s: Save, t: Ticket): Result {
  const vm = s.vms.find((v) => v.id === t.vmId);
  if (!vm) return fail("La VM n'existe plus.");
  const host = s.servers.find((sv) => sv.id === vm.hostId);
  const issue = t.issue;
  if (issue === "upload_shared") return fail("Personne ne peut vider l'upload du voisin. On attend, ou on sort de la box.");
  if (issue === "breaker") {
    s.ac.on = false;
    const others = s.servers.filter((sv) => sv.id !== vm.hostId && sv.powered).sort((a, b) => b.watts - a.watts);
    for (const sv of others) {
      if (previewWatts(s) <= BREAKER_W) break;
      sv.powered = false;
    }
    if (previewWatts(s) > BREAKER_W) return fail("Même éteint au maximum autour, l'appel dépasse 3 500 W.");
    s.breakerTripped = false;
    return ok();
  }
  if (issue === "disk_dead" && host) {
    if (!s.stock.some((i) => i.kind === "disk")) {
      const price = 5500;
      if (s.cash < price + 8000) return fail("Pas de disque en stock, et pas de quoi en acheter un.");
      s.cash -= price;
    } else {
      const spare = s.stock.find((i) => i.kind === "disk")!;
      s.stock = s.stock.filter((i) => i.id !== spare.id);
    }
    host.diskDead = false;
    host.wear = 0.05;
    host.diskKind = "ssd-enterprise";
    host.smartSent = false;
    host.powered = true;
    return ok();
  }
  if (issue === "line_down") {
    for (const line of s.lines) if (line.downUntil > s.minute) line.downUntil = s.minute;
    s.rebootReadyAt = null;
    return ok();
  }
  if (issue === "port25") {
    const line = s.lines.find((l) => l.status === "active" && l.port25 && l.blockBase);
    if (!line) return fail("Le port 25 ne s'ouvre pas sur une box. Il faut un bloc pro ou un tunnel, en service.");
    const used = new Set(taken(s).filter((ip) => ip !== vm.ip));
    const ip = line.usable.find((candidate) => !used.has(candidate));
    if (!ip) return fail("Plus d'adresse libre dans le bloc.");
    line.routed = true;
    vm.ip = ip;
    vm.prefix = line.prefix;
    vm.gateway = line.gateway;
    vm.mtu = line.mtu;
    vm.defaultRoute = true;
    return ok();
  }
  if (issue === "not_routed") {
    const loc = locate(s, vm.ip);
    const line = s.lines.find((l) => l.id === loc?.lineId);
    if (!line) return fail("Pas de bloc à router.");
    line.routed = true;
    return ok();
  }
  if (issue === "mtu") {
    const loc = locate(s, vm.ip);
    vm.mtu = loc?.mtu ?? 1420;
    return ok();
  }
  if (issue === "ipv6_off") {
    s.boxIpv6 = true;
    return ok();
  }
  if (
    issue === "needs_v4" ||
    issue === "no_ip" ||
    issue === "ip_conflict" ||
    issue === "ip_unknown" ||
    issue === "bad_gateway" ||
    issue === "no_route" ||
    issue === "no_forward"
  ) {
    const ip = freeLan(s) ?? vm.ip;
    if (!ip || ip.includes(":")) {
      const lan = freeLan(s);
      if (!lan) return fail("Plus d'adresse libre dans le LAN.");
      vm.ip = lan;
    } else if (issue !== "no_forward") {
      vm.ip = issue === "ip_conflict" || issue === "ip_unknown" || issue === "needs_v4" ? (freeLan(s) ?? ip) : ip || (freeLan(s) ?? "");
    }
    if (!vm.ip || vm.ip.includes(":") || !inCidr(vm.ip, LAN_BASE, 24)) {
      const lan = freeLan(s);
      if (!lan) return fail("Plus d'adresse LAN.");
      vm.ip = lan;
    }
    vm.prefix = 24;
    vm.gateway = LAN_GW;
    vm.defaultRoute = true;
    vm.mtu = 1500;
    const line = s.lines.find((l) => l.kind === "ftth");
    if (line && !s.forwards.some((f) => f.destIp === vm.ip && f.destPort === vm.port)) {
      const usedPorts = new Set(s.forwards.filter((f) => f.lineId === line.id).map((f) => f.extPort));
      let ext = vm.port;
      while (usedPorts.has(ext)) ext += 1;
      s.forwards.push({ id: nid(s, "fw"), lineId: line.id, extPort: ext, destIp: vm.ip, destPort: vm.port });
    }
    return ok();
  }
  if (issue === "host_down" && host) {
    host.powered = true;
    return ok();
  }
  if (issue === "no_hypervisor" && host) {
    host.hypervisor = true;
    host.hyperReadyAt = null;
    host.powered = true;
    return ok();
  }
  if (issue === "vm_off") {
    vm.status = "running";
    vm.readyAt = null;
    return ok();
  }
  if (issue === "wrong_image") {
    const ord = orderOf(s, vm);
    if (ord) vm.image = ord.image;
    return ok();
  }
  if (issue === "undersized") {
    const ord = orderOf(s, vm);
    if (!ord || !host) return fail("Devis introuvable.");
    vm.vcpu = ord.vcpu;
    vm.ramMb = ord.ramMb;
    vm.diskGb = ord.diskGb;
    return ok();
  }
  if (issue === "noisy" && host) {
    const order = orderOf(s, vm);
    const minCpu = order?.vcpu ?? 1;
    const others = hostUse(s, host.id).cpu - vm.vcpu;
    vm.vcpu = Math.max(minCpu, host.cpu - others);
    if (hostUse(s, host.id).cpu > host.cpu) return fail("Il faut retirer une autre VM : les cœurs ne suffisent pas.");
    return ok();
  }
  return fail("L'expert ne voit pas quoi faire.");
}

function previewWatts(s: Save): number {
  return connectedWatts(s);
}

export function expertTicket(s: Save, id: string): Result {
  const t = s.tickets.find((tk) => tk.id === id && tk.status === "open");
  if (!t) return fail("Ticket introuvable.");
  if (s.cash < 8000) return fail("L'expert demande 80 €.");
  const before = s.cash;
  const r = applyExpert(s, t);
  if (!r.ok) {
    s.cash = before;
    return r;
  }
  s.cash -= 8000;
  t.status = "closed";
  t.expert = true;
  t.help = 4;
  const d = s.deliveries.find((dl) => dl.id === t.deliveryId);
  if (d) d.satisfaction = Math.min(100, d.satisfaction + 4);
  notify(s, `Expert passé chez ${t.client}. Aucune XP, aucun savoir-faire.`, "info");
  return done(s);
}

export function buy(s: Save, catalogId: string): Result {
  const item = CATALOG.find((c) => c.id === catalogId);
  if (!item) return fail("Article inconnu.");
  if (s.cash < item.price) return fail("Pas assez en caisse.");
  if (item.kind === "line") {
    const kind = item.id === "line2" ? "ftth2" : item.id === "pro" ? "pro" : "tunnel";
    if (s.lines.some((l) => l.kind === kind) || s.purchases.some((p) => p.catalogId === item.id)) {
      return fail("Déjà commandé ou déjà là.");
    }
  }
  const owned = (kind: string) =>
    s.stock.some((i) => i.kind === kind) || s.purchases.some((p) => CATALOG.find((c) => c.id === p.catalogId)?.kind === kind);
  if (item.kind === "router" && (s.router.owned || owned("router"))) return fail("Un seul routeur suffit.");
  if (item.kind === "ac" && (s.ac.owned || owned("ac"))) return fail("Un climatiseur est déjà prévu.");
  if (item.kind === "probe" && (s.probeWired || owned("probe"))) return fail("Sonde déjà prévue.");
  if (item.kind === "backup" && (s.backupWired || owned("backup"))) return fail("Sauvegarde déjà prévue.");
  s.cash -= item.price;
  s.purchases.push({
    id: nid(s, "po"),
    catalogId: item.id,
    arrivesAt: s.minute + item.leadDays * 1440,
    paid: item.price,
  });
  notify(s, `${item.name} commandé. ${item.leadDays === 0 ? "Déjà là" : `${item.leadDays} j`}.`, "info");
  return done(s);
}

export function placeServer(s: Save, stockId: string, uStart: number): Result {
  const item = s.stock.find((i) => i.id === stockId && i.kind === "server");
  if (!item) return fail("Pas ce carton.");
  const cat = CATALOG.find((c) => c.id === item.catalogId);
  if (!cat) return fail("Fiche produit inconnue.");
  const u = cat.u ?? 1;
  if (!rangeFree(s, uStart, u)) return fail("Ça ne rentre pas à cet endroit.");
  s.stock = s.stock.filter((i) => i.id !== item.id);
  const srv = makeServer(s, cat, uStart, cat.name.slice(0, 18), cat.condition === "used" ? 0.22 : 0.02, Math.round(cat.price * 0.4));
  s.servers.push(srv);
  if (cat.condition === "used") s.techDebt += 2;
  bump(s, "rack");
  notify(s, `${srv.name} est sur l'étagère. Il ne fait rien tant qu'il est éteint.`, "info");
  return done(s);
}

export function sellServer(s: Save, id: string): Result {
  const srv = s.servers.find((sv) => sv.id === id);
  if (!srv) return fail("Serveur introuvable.");
  if (s.vms.some((v) => v.hostId === id)) return fail("Retire les VM d'abord.");
  if (s.diskJob?.serverId === id) return fail("Disque en cours de changement.");
  s.cash += srv.sellCents;
  s.servers = s.servers.filter((sv) => sv.id !== id);
  notify(s, `${srv.name} revendu ${Math.round(srv.sellCents / 100)} €.`, "info");
  return done(s);
}

export function sellStock(s: Save, id: string): Result {
  const item = s.stock.find((i) => i.id === id);
  if (!item) return fail("Introuvable.");
  const cat = CATALOG.find((c) => c.id === item.catalogId);
  const price = Math.round((cat?.price ?? 0) * 0.4);
  s.stock = s.stock.filter((i) => i.id !== id);
  s.cash += price;
  notify(s, `Revendu ${Math.round(price / 100)} €.`, "info");
  return done(s);
}

export function placeAc(s: Save): Result {
  const item = s.stock.find((i) => i.kind === "ac");
  if (!item) return fail("Pas de climatiseur en stock.");
  s.stock = s.stock.filter((i) => i.id !== item.id);
  s.ac.owned = true;
  s.ac.on = false;
  notify(s, "Climatiseur posé. Éteint, il ne change rien. Allumé, 800 W.", "info");
  return done(s);
}

export function toggleAc(s: Save, on: boolean): Result {
  if (!s.ac.owned) return fail("Pas de climatiseur.");
  s.ac.on = on;
  return done(s);
}

export function wireProbe(s: Save): Result {
  const item = s.stock.find((i) => i.kind === "probe");
  if (!item) return fail("Pas de sonde en stock.");
  s.stock = s.stock.filter((i) => i.id !== item.id);
  s.probeWired = true;
  notify(s, "Sonde SMART sur le LAN. Les disques peuvent prévenir.", "info");
  return done(s);
}

export function wireBackup(s: Save): Result {
  const item = s.stock.find((i) => i.kind === "backup");
  if (!item) return fail("Pas de disque de sauvegarde en stock.");
  s.stock = s.stock.filter((i) => i.id !== item.id);
  s.backupWired = true;
  notify(s, "Disque de sauvegarde branché. Lance une copie, ou attends cette nuit.", "info");
  return done(s);
}

export function backupNow(s: Save, serverId: string): Result {
  if (!s.backupWired) return fail("Rien n'est branché pour recevoir la copie.");
  const srv = s.servers.find((sv) => sv.id === serverId);
  if (!srv || !srv.powered || srv.diskDead) return fail("La machine doit être allumée, disque vivant.");
  srv.backupReadyAt = s.minute + 20;
  notify(s, `Sauvegarde de ${srv.name} : 20 min.`, "info");
  return done(s);
}

export function placeRouter(s: Save, uStart: number): Result {
  const item = s.stock.find((i) => i.kind === "router");
  if (!item) return fail("Pas de routeur en stock.");
  if (s.router.racked) return fail("Déjà racké.");
  if (!rangeFree(s, uStart, 1)) return fail("Pas la place.");
  s.stock = s.stock.filter((i) => i.id !== item.id);
  s.router.owned = true;
  s.router.racked = true;
  s.router.uStart = uStart;
  s.router.powered = false;
  bump(s, "rack");
  notify(s, "Routeur racké. Sans câble, sans NAT, c'est une brique.", "info");
  return done(s);
}

export function patchRouter(s: Save, patch: { powered?: boolean; lan?: boolean; nat?: boolean; wanId?: string }): Result {
  if (!s.router.racked) return fail("Racke le routeur d'abord.");
  if (patch.powered !== undefined) s.router.powered = patch.powered;
  if (patch.lan !== undefined) s.router.lan = patch.lan;
  if (patch.nat !== undefined) s.router.nat = patch.nat;
  if (patch.wanId) {
    if (s.router.wan.includes(patch.wanId)) s.router.wan = s.router.wan.filter((id) => id !== patch.wanId);
    else s.router.wan = [...s.router.wan, patch.wanId];
  }
  return done(s);
}

export function bridgeBox(s: Save, on: boolean): Result {
  s.boxBridged = on;
  notify(
    s,
    on
      ? "Box en pont. Le NAT de la box est mort. Seul un routeur raccordé peut reprendre."
      : "La box refait le NAT.",
    on ? "warn" : "info",
  );
  return done(s);
}

export function setIpv6(s: Save, on: boolean): Result {
  s.boxIpv6 = on;
  notify(s, on ? "IPv6 activé sur la box." : "IPv6 coupé.", "info");
  return done(s);
}

export function activateLine(s: Save, id: string): Result {
  const line = s.lines.find((l) => l.id === id);
  if (!line) return fail("Ligne introuvable.");
  if (line.status !== "delivered") return fail(line.status === "active" ? "Déjà en service." : "Pas encore livrée.");
  line.status = "active";
  const extra = line.blockBase ? " La route du bloc n'est pas posée." : "";
  notify(s, `${line.name} en service.${extra}`, "info");
  return done(s);
}

export function setRouted(s: Save, id: string, on: boolean): Result {
  const line = s.lines.find((l) => l.id === id);
  if (!line || !line.blockBase) return fail("Cette ligne n'a pas de bloc.");
  if (line.status !== "active") return fail("Mets-la en service d'abord.");
  line.routed = on;
  notify(s, on ? `Route posée : ${line.name}.` : `Route retirée : ${line.name}.`, "info");
  return done(s);
}

export function setLineRole(s: Save, id: string, role: Line["role"]): Result {
  const line = s.lines.find((l) => l.id === id);
  if (!line || line.kind === "ftth") return fail("La box du salon reste la ligne principale.");
  line.role = role;
  if (role === "balance") {
    notify(s, "Répartition sans session stable : les jeux vont décrocher.", "warn");
    for (const d of s.deliveries) {
      const vm = s.vms.find((v) => v.id === d.vmId);
      if (d.active && vm?.image === "game") d.satisfaction = Math.max(0, d.satisfaction - 14);
    }
  } else notify(s, `${line.name} en ${role === "backup" ? "secours" : "rôle simple"}.`, "info");
  return done(s);
}

export function rebootBox(s: Save): Result {
  if (s.rebootReadyAt && s.rebootReadyAt > s.minute) return fail("Elle redémarre déjà.");
  const wait = s.mods.fastReboot ? 8 : 20;
  s.rebootReadyAt = s.minute + wait;
  notify(s, `Redémarrage de la box. ${wait} min.`, "info");
  return done(s);
}

export function resetBreaker(s: Save): Result {
  if (!s.breakerTripped) return fail("Déjà fermé.");
  if (connectedWatts(s) > BREAKER_W) return fail("Encore au-dessus de 3 500 W. Coupe une machine ou la clim.");
  s.breakerTripped = false;
  notify(s, "Disjoncteur réarmé.", "info");
  closeIncident(s, "breaker");
  return done(s);
}

export function replaceDisk(s: Save, serverId: string): Result {
  const srv = s.servers.find((sv) => sv.id === serverId);
  if (!srv) return fail("Serveur introuvable.");
  if (!srv.diskDead && srv.wear < 0.7) return fail("Ce disque tient encore.");
  if (s.diskJob) return fail("Un remplacement est déjà en cours.");
  const spare = s.stock.find((i) => i.kind === "disk");
  if (!spare) return fail("Pas de disque de rechange en stock.");
  s.stock = s.stock.filter((i) => i.id !== spare.id);
  srv.powered = false;
  const mins = srv.backedUp ? 30 : s.mods.fastRestore ? 180 : 360;
  s.diskJob = { serverId, readyAt: s.minute + mins };
  notify(s, `Changement de disque sur ${srv.name}. ${mins} min, machine coupée.`, "info");
  return done(s);
}

export function installMirror(s: Save, serverId: string): Result {
  if (!hasTalent(s, "hw-2")) return fail("Il faut le talent Miroir.");
  const srv = s.servers.find((sv) => sv.id === serverId);
  if (!srv) return fail("Serveur introuvable.");
  if (srv.mirror) return fail("Déjà miroir.");
  const spare = s.stock.find((i) => i.kind === "disk");
  if (!spare) return fail("Un disque de rechange doit être en stock.");
  s.stock = s.stock.filter((i) => i.id !== spare.id);
  srv.mirror = true;
  notify(s, `Miroir armé sur ${srv.name}. Une panne sera absorbée, une seule.`, "info");
  return done(s);
}

export function burnIn(s: Save, serverId: string): Result {
  if (!hasTalent(s, "hw-3")) return fail("Il faut le talent Burn-in.");
  const srv = s.servers.find((sv) => sv.id === serverId);
  if (!srv || !srv.powered) return fail("La machine doit être allumée.");
  if (s.vms.some((v) => v.hostId === serverId && v.status !== "stopped")) return fail("Arrête les VM d'abord.");
  srv.burnUntil = s.minute + 48 * 60;
  notify(s, `${srv.name} en burn-in 48 h. Pas de nouvelle VM pendant ce temps.`, "info");
  return done(s);
}

export function snapVm(s: Save, id: string): Result {
  if (!hasTalent(s, "sys-3")) return fail("Il faut le talent Instantané.");
  const vm = s.vms.find((v) => v.id === id);
  if (!vm) return fail("VM introuvable.");
  const day = Math.floor(s.minute / 1440);
  if (s.lastSnapDay === day) return fail("Déjà un instantané aujourd'hui.");
  vm.snap = { ip: vm.ip, prefix: vm.prefix, gateway: vm.gateway, defaultRoute: vm.defaultRoute, mtu: vm.mtu, day };
  s.lastSnapDay = day;
  notify(s, `Instantané réseau de ${vm.name}.`, "info");
  return done(s);
}

export function restoreVm(s: Save, id: string): Result {
  const vm = s.vms.find((v) => v.id === id);
  if (!vm?.snap) return fail("Pas d'instantané.");
  vm.ip = vm.snap.ip;
  vm.prefix = vm.snap.prefix;
  vm.gateway = vm.snap.gateway;
  vm.defaultRoute = vm.snap.defaultRoute;
  vm.mtu = vm.snap.mtu;
  notify(s, `Réseau de ${vm.name} restauré.`, "info");
  return done(s);
}

export function creditClient(s: Save, deliveryId: string): Result {
  if (!hasTalent(s, "cli-3")) return fail("Il faut le talent Avoir.");
  const d = s.deliveries.find((dl) => dl.id === deliveryId && dl.active);
  if (!d) return fail("Client introuvable.");
  if (d.credited) return fail("Déjà un avoir ce contrat.");
  const cost = Math.max(100, Math.round(d.monthlyCents * 0.15));
  if (s.cash < cost) return fail("Pas assez pour l'avoir.");
  s.cash -= cost;
  d.credited = true;
  d.satisfaction = Math.max(d.satisfaction, 72);
  d.unhappySince = 0;
  notify(s, `Avoir envoyé à ${d.client}.`, "info");
  return done(s);
}

export function spendTalent(s: Save, id: string): Result {
  const def = TALENTS.find((t) => t.id === id);
  if (!def) return fail("Talent inconnu.");
  if (s.talents.includes(id)) return fail("Déjà pris.");
  if (s.talentPoints < 1) return fail("Pas de point de talent.");
  for (const req of def.requires) if (!s.talents.includes(req)) return fail("Le rang d'avant manque.");
  s.talentPoints -= 1;
  s.talents.push(id);
  notify(s, `Talent : ${def.name}.`, "info");
  return done(s);
}

export function startChantier(s: Save): Result {
  if (s.techDebt < 4) return fail("Pas grand-chose à remettre à plat.");
  if (s.cash < 4000) return fail("Le chantier coûte 40 €.");
  if (s.chantierUntil > s.minute) return fail("Déjà en cours.");
  s.cash -= 4000;
  s.chantierUntil = s.minute + 4 * 60;
  notify(s, "Remise à plat lancée. 4 h.", "info");
  return done(s);
}

export function pickPostmortem(s: Save, incidentId: string, optionId: string): Result {
  const inc = s.incidents.find((i) => i.id === incidentId);
  if (!inc || !inc.closedAt || inc.postmortem) return fail("Rien à trancher.");
  const table = POSTMORTEMS[inc.kind];
  if (!table?.options.some((o) => o.id === optionId)) return fail("Choix inconnu.");
  inc.postmortem = optionId;
  if (optionId === "extractor") s.mods.extractor = true;
  if (optionId === "clim") s.mods.climContract = true;
  if (optionId === "sequence" || optionId === "ups-habit") s.mods.sequence = true;
  if (optionId === "efficient") s.mods.efficient = true;
  if (optionId === "weekly") s.mods.weeklySmart = true;
  if (optionId === "fast") s.mods.fastRestore = true;
  if (optionId === "fastboot") s.mods.fastReboot = true;
  if (optionId === "ups") s.mods.ups = true;
  notify(s, "Noté. C'est une amélioration permanente.", "info");
  return done(s);
}

function openIncident(s: Save, kind: Incident["kind"], title: string, detail: string): void {
  if (s.incidents.some((i) => i.kind === kind && !i.closedAt)) return;
  const openCrit = s.incidents.filter((i) => !i.closedAt && i.kind !== "upload").length;
  const cap = dayIndex(s.minute) < 40 ? 2 : 3;
  if (kind !== "upload" && openCrit >= cap) return;
  s.incidents.unshift({
    id: nid(s, "inc"),
    kind,
    title,
    detail,
    openedAt: s.minute,
    closedAt: null,
    postmortem: null,
  });
}

function closeIncident(s: Save, kind: Incident["kind"]): void {
  const inc = s.incidents.find((i) => i.kind === kind && !i.closedAt);
  if (!inc) return;
  inc.closedAt = s.minute;
  if (POSTMORTEMS[kind]) notify(s, `À trancher : ${inc.title}. Trois façons de ne plus le subir pareil.`, "info");
}

export function objectiveDone(s: Save, id: string): boolean {
  const healthy = s.deliveries.filter((d) => {
    if (!d.active) return false;
    const vm = s.vms.find((v) => v.id === d.vmId);
    return !!vm && serviceOk(diagnoseVm(s, vm));
  }).length;
  if (id === "power") return s.did.power;
  if (id === "hyper") return s.servers.some((sv) => sv.hypervisor);
  if (id === "reach") return s.did.vmReach || healthy > 0;
  if (id === "four") return healthy >= 4;
  if (id === "exit") return secondExit(s);
  if (id === "rep") return s.reputation >= 50;
  if (id === "cash") return s.stats.revenueCents >= 12000 && s.cash > 0;
  return false;
}

function secondExit(s: Save): boolean {
  if (s.lines.some((l) => l.kind !== "ftth" && l.status === "active")) return true;
  return s.boxBridged && s.router.racked && s.router.powered && s.router.lan && s.router.wan.length > 0 && s.router.nat;
}

export function bonusDone(s: Save, id: string): boolean {
  if (id === "v6") {
    return s.deliveries.some((d) => {
      if (!d.active) return false;
      const order = s.orders.find((o) => o.id === d.orderId);
      const vm = s.vms.find((v) => v.id === d.vmId);
      return !!order && !order.needsV4 && !!vm && vm.ip.includes(":") && serviceOk(diagnoseVm(s, vm));
    });
  }
  if (id === "mtu") {
    return s.vms.some((vm) => {
      const loc = locate(s, vm.ip);
      return loc?.kind === "block" && loc.mtu <= 1420 && vm.mtu <= loc.mtu && serviceOk(diagnoseVm(s, vm));
    });
  }
  if (id === "heat") return s.did.heatResolved && !s.did.heatFailed;
  if (id === "tickets") return s.stats.ticketsClosed >= 5;
  if (id === "know") return Object.values(s.knowhow).some((n) => n >= 5);
  return false;
}

export function checklist(s: Save): { id: string; label: string; done: boolean }[] {
  const hostConfigured = s.servers.some((sv) => {
    if (!sv.ip) return false;
    const issues = diagnoseHost(s, sv.id);
    return !issues.includes("bad_gateway") && !issues.includes("no_route") && !issues.includes("no_ip");
  });
  const forwarded = s.servers.some((sv) => s.forwards.some((f) => f.destIp === sv.ip && f.destPort === sv.servicePort));
  return [
    { id: "on", label: "Allumer un serveur", done: s.did.power },
    { id: "ip", label: "Poser IP, masque, passerelle, route", done: hostConfigured },
    { id: "fw", label: "Rediriger un port vers ce serveur", done: forwarded },
    { id: "hy", label: "Finir l'installation de l'hyperviseur", done: s.servers.some((sv) => sv.hypervisor) },
    { id: "vm", label: "Créer la VM de la commande", done: s.vms.some((v) => v.status === "running" || v.status === "creating") },
    { id: "test", label: "Lancer un test depuis Internet", done: s.did.tested },
    { id: "go", label: "Livrer", done: s.stats.delivers > 0 },
  ];
}

function latch(s: Save): void {
  if (s.deliveries.some((d) => d.active && s.vms.some((v) => v.id === d.vmId && serviceOk(diagnoseVm(s, v))))) {
    s.did.vmReach = true;
  }
  if (s.servers.some((sv) => pingOk(diagnoseHost(s, sv.id)))) s.did.hostReach = true;
  if (!s.did.era && OBJECTIVES.filter((o) => o.required).every((o) => objectiveDone(s, o.id))) {
    s.did.era = true;
    grantXp(s, 150);
    notify(s, "Le garage bloque. Plus de courant, une seule vraie sortie, aucun SLA. La colocation n'est pas dans cette version — tu peux continuer.", "info");
  }
}

function effects(s: Save): boolean {
  let changed = false;
  if (s.env.watts > BREAKER_W && !s.breakerTripped) {
    s.breakerTripped = true;
    changed = true;
    notify(s, "16 A. Tout saute, la box comprise.", "bad");
    openIncident(s, "breaker", "Disjoncteur", "L'appel a dépassé 3 500 W. Rien ne repart tant que la charge n'a pas baissé.");
  }
  if (hasTalent(s, "pwr-2")) {
    if (s.env.watts >= 2800 && !s.did.warned80 && !s.breakerTripped) {
      s.did.warned80 = true;
      notify(s, "80 % du disjoncteur. Encore un gros appel et ça saute.", "warn");
    }
    if (s.env.watts < 2500) s.did.warned80 = false;
  }
  if (s.env.indoor >= 40 && s.servers.some((sv) => sv.powered)) {
    if (!s.events.thermalLatch) {
      for (const sv of s.servers) sv.powered = false;
      s.events.thermalLatch = true;
      s.did.heatFailed = true;
      changed = true;
      notify(s, "40 °C. Les machines se coupent pour ne pas griller.", "bad");
      openIncident(s, "heat", "Coupure thermique", "Le garage a dépassé 40 °C. La clim ou moins de machines, avant de réallumer.");
    }
  } else if (s.env.indoor < 35) s.events.thermalLatch = false;
  return changed;
}

function touch(s: Save): void {
  derive(s);
  if (effects(s)) derive(s);
  latch(s);
  let level = 1;
  while (level < 40 && s.xp >= xpToReach(level + 1)) level += 1;
  if (level > s.level) {
    const gain = level - s.level;
    s.level = level;
    s.talentPoints += gain;
    notify(s, `Niveau ${level}. ${gain} point${gain > 1 ? "s" : ""} de talent.`, "info");
  }
  s.reputation = Math.max(0, Math.min(100, s.reputation));
}

export function stepMinute(prev: Save): Save {
  const s = structuredClone(prev);
  if (!s.started || s.speed === 0) return prev;
  s.minute += 1;
  completions(s);
  if (s.minute % 60 === 0) hourly(s);
  if (s.minute % 1440 === 0) daily(s);
  deadlines(s);
  firePending(s);
  sweepSla(s);
  autoFailover(s);
  maybeSpawn(s);
  touch(s);
  return s;
}

function completions(s: Save): void {
  for (const srv of s.servers) {
    if (srv.hyperReadyAt && s.minute >= srv.hyperReadyAt) {
      srv.hyperReadyAt = null;
      srv.hypervisor = true;
      bump(s, "hyper");
      notify(s, `Hyperviseur prêt sur ${srv.name}.`, "info");
    }
    if (srv.backupReadyAt && s.minute >= srv.backupReadyAt) {
      srv.backupReadyAt = null;
      srv.backedUp = true;
      notify(s, `Copie terminée : ${srv.name}.`, "info");
    }
    if (srv.burnUntil && s.minute >= srv.burnUntil) {
      srv.burnUntil = null;
      srv.burned = true;
      notify(s, `Burn-in terminé : ${srv.name}. Moins de pannes de jeunesse.`, "info");
    }
  }
  for (const vm of s.vms) {
    if (vm.readyAt && s.minute >= vm.readyAt && vm.status === "creating") {
      vm.readyAt = null;
      vm.status = "running";
      bump(s, "vm");
      notify(s, `${vm.name} est démarrée. Le réseau, c'est encore à toi.`, "info");
    }
  }
  const due = s.purchases.filter((p) => s.minute >= p.arrivesAt);
  if (due.length) {
    s.purchases = s.purchases.filter((p) => s.minute < p.arrivesAt);
    for (const p of due) materialize(s, p.catalogId);
  }
  if (s.rebootReadyAt && s.minute >= s.rebootReadyAt) {
    s.rebootReadyAt = null;
    for (const line of s.lines) if (line.kind === "ftth" || line.kind === "ftth2") line.downUntil = Math.min(line.downUntil, s.minute);
    notify(s, "La box a repris.", "info");
    closeIncident(s, "box");
  }
  const ftth = s.lines.find((l) => l.kind === "ftth");
  if (ftth && ftth.downUntil <= s.minute && s.incidents.some((i) => i.kind === "box" && !i.closedAt)) {
    closeIncident(s, "box");
  }
  if (s.diskJob && s.minute >= s.diskJob.readyAt) {
    const srv = s.servers.find((sv) => sv.id === s.diskJob!.serverId);
    s.diskJob = null;
    if (srv) {
      srv.diskDead = false;
      srv.wear = 0.04;
      srv.diskKind = "ssd-enterprise";
      srv.smartSent = false;
      notify(s, `Disque neuf sur ${srv.name}. Réallume-la.`, "info");
    }
    closeIncident(s, "disk");
  }
  if (s.chantierUntil && s.minute >= s.chantierUntil && s.chantierUntil !== 0) {
    s.chantierUntil = 0;
    s.techDebt = Math.max(0, s.techDebt - 8);
    notify(s, "Chantier fini. La tension du parc redescend.", "info");
  }
  if (s.uploadUntil && s.minute >= s.uploadUntil) {
    s.uploadUntil = 0;
    closeIncident(s, "upload");
  }
}

function materialize(s: Save, catalogId: string): void {
  const item = CATALOG.find((c) => c.id === catalogId);
  if (!item) return;
  if (item.kind === "line") {
    if (item.id === "line2") {
      s.lines.push({
        id: nid(s, "line"),
        kind: "ftth2",
        name: "Deuxième FTTH",
        status: "delivered",
        monthlyCents: item.monthly ?? 2900,
        downUntil: 0,
        publicIp: LINE2_IP,
        blockBase: "",
        prefix: 32,
        gateway: LAN_GW,
        usable: [],
        prefixRep: 30,
        mtu: 1500,
        port25: false,
        routed: false,
        role: "backup",
      });
    } else if (item.id === "pro") {
      s.lines.push({
        id: nid(s, "line"),
        kind: "pro",
        name: "Fibre pro",
        status: "delivered",
        monthlyCents: item.monthly ?? 4900,
        downUntil: 0,
        publicIp: "",
        blockBase: PRO.base,
        prefix: PRO.prefix,
        gateway: PRO.gateway,
        usable: [...PRO.usable],
        prefixRep: 74,
        mtu: 1500,
        port25: true,
        routed: false,
        role: "primary",
      });
    } else {
      s.lines.push({
        id: nid(s, "line"),
        kind: "tunnel",
        name: "Tunnel /29",
        status: "delivered",
        monthlyCents: item.monthly ?? 1800,
        downUntil: 0,
        publicIp: "",
        blockBase: TUN.base,
        prefix: TUN.prefix,
        gateway: TUN.gateway,
        usable: [...TUN.usable],
        prefixRep: 58,
        mtu: 1420,
        port25: true,
        routed: false,
        role: "primary",
      });
    }
    notify(s, `${item.name} est livré. À mettre en service — ce n'est pas automatique.`, "info");
    return;
  }
  s.stock.push({ id: nid(s, "stk"), catalogId: item.id, kind: item.kind ?? "disk" });
  notify(s, `Carton livré : ${item.name}.`, "info");
}

function hourly(s: Save): void {
  s.tempHistory.push(Math.round(s.env.indoor));
  if (s.tempHistory.length > 24) s.tempHistory.shift();
  for (const d of s.deliveries) {
    if (!d.active) continue;
    const vm = s.vms.find((v) => v.id === d.vmId);
    if (!vm) continue;
    const issues = diagnoseVm(s, vm);
    const up = serviceOk(issues);
    if (up && !issues.some((i) => SOFT.has(i))) {
      d.satisfaction = Math.min(100, d.satisfaction + 1);
      d.unhappySince = 0;
    } else if (!up) {
      d.satisfaction = Math.max(0, d.satisfaction - 4);
      if (!d.unhappySince) d.unhappySince = s.minute;
    } else {
      d.satisfaction = Math.max(0, d.satisfaction - 1);
    }
    if (d.satisfaction < 22 && d.unhappySince && s.minute - d.unhappySince > 36 * 60) {
      d.active = false;
      s.reputation -= repLoss(s, 5);
      for (const t of s.tickets) if (t.deliveryId === d.id && t.status === "open") t.status = "closed";
      notify(s, `${d.client} résilie.`, "bad");
      continue;
    }
    const primary = primaryIssue(issues);
    const pending = s.pending.some((p) => p.deliveryId === d.id);
    if (primary && !pending && !s.tickets.some((t) => t.deliveryId === d.id && t.status === "open")) {
      if (!up || SOFT.has(primary)) openTicket(s, d, vm, primary);
    }
  }
}

function daily(s: Save): void {
  const rev = Math.round(mrr(s) / 30);
  const cost = Math.round(monthlyCost(s) / 30);
  s.cash += rev - cost;
  s.stats.revenueCents += rev;
  s.cashHistory.push(s.cash);
  if (s.cashHistory.length > 32) s.cashHistory.shift();
  if (s.backupWired) {
    for (const srv of s.servers) if (srv.powered && !srv.diskDead) srv.backedUp = true;
  }
  const day = dayIndex(s.minute);
  if (hasTalent(s, "biz-3")) {
    const calm = s.deliveries.filter((d) => d.active).length >= 3 && !s.tickets.some((t) => t.status === "open");
    if (calm && day - s.did.cleanBillDay >= 5) {
      s.did.cleanBillDay = day;
      s.reputation += 1;
      notify(s, "Cinq jours sans ticket ouvert. +1 réputation.", "info");
    }
  }
  for (const srv of s.servers) {
    srv.ageDays += 1;
    if (srv.warrantyDays > 0) srv.warrantyDays -= 1;
    if (!srv.powered) continue;
    const load = s.vms.some((v) => v.hostId === srv.id && v.status === "running");
    let gain = 0.004;
    if (load && srv.diskKind === "ssd-consumer") gain += 0.03;
    if (load && srv.condition === "used") gain += 0.006;
    srv.wear = Math.min(1, srv.wear + gain);
    const watch = s.probeWired || hasTalent(s, "hw-1") || s.mods.weeklySmart;
    if (watch && srv.wear >= 0.72 && !srv.smartSent) {
      srv.smartSent = true;
      notify(s, `SMART — ${srv.name} : le disque lâche bientôt.`, "warn");
    }
    if (!srv.diskDead && srv.wear > 0.84) {
      let p = (srv.wear - 0.8) * 0.85;
      if (srv.condition === "used") p *= 1.45;
      if (srv.condition === "new") p *= 0.55;
      if (srv.burned) p *= 0.5;
      if (s.env.indoor >= 34) p *= 1.3;
      p *= 1 + Math.min(1, s.techDebt / 20);
      if (s.difficulty === "calm") p *= 0.5;
      if (s.difficulty === "oncall") p *= 1.5;
      if (rng(s) < p) killDisk(s, srv);
    }
  }
  script(s, day);
}

function killDisk(s: Save, srv: Server): void {
  if (srv.mirror) {
    srv.mirror = false;
    srv.wear = 0.12;
    srv.smartSent = false;
    notify(s, `Le miroir de ${srv.name} a pris la panne. Il n'y a plus de copie.`, "warn");
    return;
  }
  srv.diskDead = true;
  srv.powered = false;
  for (const d of s.deliveries) {
    const vm = s.vms.find((v) => v.id === d.vmId);
    if (d.active && vm?.hostId === srv.id) d.satisfaction = Math.max(0, d.satisfaction - (srv.backedUp ? 10 : 30));
  }
  notify(s, `${srv.name} : disque mort.`, "bad");
  openIncident(s, "disk", "Disque mort", `${srv.name} ne redémarrera pas sans un disque de rechange. Une sauvegarde raccourcit la remise en route.`);
}

function script(s: Save, day: number): void {
  if (day >= 5 && !s.did.upload) {
    s.did.upload = true;
    s.uploadUntil = s.minute + 6 * 60;
    notify(s, "Le voisin sature l'upload de la box. Environ 6 h.", "warn");
    openIncident(s, "upload", "Upload saturé", "Les jeux derrière la box rame. Une fibre pro ou un tunnel n'empruntent pas ce tuyau.");
  }
  if (day >= 9 && !s.did.heatAnnounced) {
    s.did.heatAnnounced = true;
    notify(s, "Canicule annoncée dans deux jours. Le garage va chauffer.", "warn");
  }
  if (day >= 11 && !s.did.heatStarted) {
    s.did.heatStarted = true;
    s.heatUntil = s.minute + 2 * 1440;
    notify(s, "La canicule est là.", "bad");
    openIncident(s, "heat", "Canicule", "Deux jours de chaleur. Sans clim, les machines peuvent se couper toutes seules.");
  }
  if (s.did.heatStarted && !s.did.heatResolved && s.heatUntil && s.minute >= s.heatUntil) {
    s.did.heatResolved = true;
    closeIncident(s, "heat");
    if (!s.did.heatFailed) {
      grantXp(s, 40);
      notify(s, "La canicule retombe. Rien ne s'est coupé.", "info");
    } else notify(s, "La canicule retombe. Il y a eu une coupure thermique.", "warn");
  }
  if (day >= 15 && !s.did.box) {
    s.did.box = true;
    const ftth = s.lines.find((l) => l.kind === "ftth");
    if (ftth) {
      ftth.downUntil = s.minute + (s.mods.ups ? 40 : 120);
      notify(s, "La box ne répond plus. Personne ne viendra. Un redémarrage, de ta main.", "bad");
      openIncident(s, "box", "Box morte", "Le FAI grand public ne garantit rien. Redémarre la box, ou bascule si tu as une autre sortie.");
    }
  }
}

function deadlines(s: Save): void {
  for (const order of s.orders) {
    if (order.status === "open" && s.minute > order.dueAt) {
      order.status = "expired";
      s.reputation -= repLoss(s, 4);
      notify(s, `${order.client} n'a pas attendu. Commande perdue.`, "warn");
    }
  }
}

function firePending(s: Save): void {
  const due = s.pending.filter((p) => s.minute >= p.at);
  if (!due.length) return;
  s.pending = s.pending.filter((p) => s.minute < p.at);
  for (const p of due) {
    const d = s.deliveries.find((dl) => dl.id === p.deliveryId && dl.active);
    const vm = s.vms.find((v) => v.id === p.vmId);
    if (!d || !vm) continue;
    const issue = primaryIssue(diagnoseVm(s, vm));
    if (!issue) continue;
    openTicket(s, d, vm, issue);
  }
}

function sweepSla(s: Save): void {
  for (const t of s.tickets) {
    if (t.status !== "open" || t.breached) continue;
    if (s.minute > t.openedAt + t.slaMinutes) {
      t.breached = true;
      s.reputation -= repLoss(s, 6);
      const d = s.deliveries.find((dl) => dl.id === t.deliveryId);
      if (d) d.satisfaction = Math.max(0, d.satisfaction - 12);
      notify(s, `SLA dépassé — ${t.client}.`, "bad");
    }
  }
}

function autoFailover(s: Save): void {
  if (!hasTalent(s, "net-2")) return;
  const backup = s.lines.find((l) => l.role === "backup" && l.status === "active" && edgeUp(s, l.id));
  if (!backup) return;
  let moved = false;
  for (const f of s.forwards) {
    if (f.lineId !== backup.id && !edgeUp(s, f.lineId)) {
      f.lineId = backup.id;
      moved = true;
    }
  }
  if (moved) notify(s, `Bascule : redirections reprises par ${backup.name}.`, "info");
}

function hasPublic(s: Save): boolean {
  return s.lines.some((l) => l.blockBase && l.status === "active");
}

function maybeSpawn(s: Save): void {
  if (s.minute < s.nextOrderAt) return;
  const open = s.orders.filter((o) => o.status === "open").length;
  if (open >= 3) {
    s.nextOrderAt = s.minute + 6 * 60;
    return;
  }
  const day = dayIndex(s.minute);
  const pool = TEMPLATES.filter((t) => day >= t.minDay && s.reputation >= t.minRep && (!t.needsPublic || hasPublic(s)));
  const usable = pool.filter((t) => !s.orders.some((o) => o.status === "open" && o.templateId === t.id));
  if (!usable.length) {
    s.nextOrderAt = s.minute + 10 * 60;
    return;
  }
  const total = usable.reduce((a, t) => a + t.weight, 0);
  let r = rng(s) * total;
  let pick = usable[0]!;
  for (const t of usable) {
    r -= t.weight;
    if (r <= 0) {
      pick = t;
      break;
    }
  }
  pushOrder(s, pick);
  const gap = s.difficulty === "calm" ? 30 : s.difficulty === "oncall" ? 14 : 20;
  s.nextOrderAt = s.minute + Math.round(gap * 60 * (0.75 + rng(s) * 0.5));
}

export function publicBlocks(s: Save): Line[] {
  return s.lines.filter((l) => l.blockBase && l.status === "active");
}

export { BONUSES, OBJECTIVES };
