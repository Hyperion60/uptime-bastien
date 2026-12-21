export const SAVE_VERSION = 1;

export type Difficulty = "calm" | "normal" | "oncall";
export type Speed = 0 | 1 | 2 | 3 | 5;
export type Condition = "new" | "refurb" | "used";
export type DiskKind = "ssd-consumer" | "ssd-enterprise" | "hdd";
export type ImageKind = "web" | "game" | "mail" | "plain";
export type LineKind = "ftth" | "ftth2" | "pro" | "tunnel";
export type LineStatus = "pending" | "delivered" | "active" | "down";
export type ViewId =
  | "dash"
  | "room"
  | "net"
  | "infra"
  | "clients"
  | "orders"
  | "stock"
  | "shop"
  | "talents";

export type Issue =
  | "breaker"
  | "disk_dead"
  | "host_down"
  | "no_hypervisor"
  | "vm_off"
  | "no_ip"
  | "ip_conflict"
  | "ip_unknown"
  | "bad_gateway"
  | "no_route"
  | "ipv6_off"
  | "needs_v4"
  | "line_down"
  | "no_forward"
  | "port25"
  | "not_routed"
  | "mtu"
  | "wrong_image"
  | "undersized"
  | "upload_shared"
  | "noisy";

export type Layer = "L1" | "L2" | "L3" | "Routage" | "Politique";

export interface Hop {
  layer: Layer;
  name: string;
  ok: boolean;
  detail: string;
}

export interface Probe {
  ping: boolean;
  service: boolean;
  big: boolean;
  issues: Issue[];
  hops: Hop[];
  note: string;
}

export interface Server {
  id: string;
  name: string;
  catalogId: string;
  condition: Condition;
  cpu: number;
  ramMb: number;
  diskGb: number;
  diskKind: DiskKind;
  wear: number;
  watts: number;
  u: number;
  uStart: number | null;
  powered: boolean;
  hypervisor: boolean;
  hyperReadyAt: number | null;
  ip: string;
  prefix: number;
  gateway: string;
  defaultRoute: boolean;
  mtu: number;
  diskDead: boolean;
  inrushUntil: number;
  backedUp: boolean;
  backupReadyAt: number | null;
  mirror: boolean;
  burned: boolean;
  burnUntil: number | null;
  ageDays: number;
  warrantyDays: number;
  sellCents: number;
  smartSent: boolean;
  servicePort: number;
}

export interface Vm {
  id: string;
  name: string;
  hostId: string;
  orderId: string | null;
  vcpu: number;
  ramMb: number;
  diskGb: number;
  image: ImageKind;
  status: "creating" | "running" | "stopped";
  readyAt: number | null;
  ip: string;
  prefix: number;
  gateway: string;
  defaultRoute: boolean;
  mtu: number;
  port: number;
  snap: NetSnap | null;
}

export interface NetSnap {
  ip: string;
  prefix: number;
  gateway: string;
  defaultRoute: boolean;
  mtu: number;
  day: number;
}

export interface Forward {
  id: string;
  lineId: string;
  extPort: number;
  destIp: string;
  destPort: number;
}

export interface Line {
  id: string;
  kind: LineKind;
  name: string;
  status: LineStatus;
  monthlyCents: number;
  downUntil: number;
  publicIp: string;
  blockBase: string;
  prefix: number;
  gateway: string;
  usable: string[];
  prefixRep: number;
  mtu: number;
  port25: boolean;
  routed: boolean;
  role: "primary" | "backup" | "balance";
}

export interface Order {
  id: string;
  templateId: string;
  client: string;
  title: string;
  blurb: string;
  setupCents: number;
  monthlyCents: number;
  vcpu: number;
  ramMb: number;
  diskGb: number;
  port: number;
  image: ImageKind;
  needsV4: boolean;
  placedAt: number;
  dueAt: number;
  status: "open" | "delivered" | "expired" | "refused";
  xp: number;
  probed: boolean;
}

export interface Delivery {
  id: string;
  orderId: string;
  vmId: string;
  client: string;
  title: string;
  monthlyCents: number;
  satisfaction: number;
  unhappySince: number;
  active: boolean;
  credited: boolean;
}

export interface Ticket {
  id: string;
  deliveryId: string;
  vmId: string;
  client: string;
  issue: Issue;
  openedAt: number;
  slaMinutes: number;
  status: "open" | "closed";
  help: 0 | 1 | 2 | 3 | 4;
  breached: boolean;
  expert: boolean;
}

export interface PendingTicket {
  id: string;
  at: number;
  deliveryId: string;
  vmId: string;
}

export interface Purchase {
  id: string;
  catalogId: string;
  arrivesAt: number;
  paid: number;
}

export interface StockItem {
  id: string;
  catalogId: string;
  kind: "server" | "disk" | "router" | "ac" | "probe" | "backup";
}

export interface Incident {
  id: string;
  kind: "heat" | "breaker" | "disk" | "box" | "upload";
  title: string;
  detail: string;
  openedAt: number;
  closedAt: number | null;
  postmortem: string | null;
}

export interface Alert {
  id: string;
  text: string;
  level: "info" | "warn" | "bad";
  minute: number;
  read: boolean;
}

export interface LogLine {
  m: number;
  text: string;
  level: "info" | "warn" | "bad";
}

export interface DiskJob {
  serverId: string;
  readyAt: number;
}

export interface Mods {
  extractor: boolean;
  climContract: boolean;
  sequence: boolean;
  efficient: boolean;
  weeklySmart: boolean;
  ups: boolean;
  fastReboot: boolean;
  fastRestore: boolean;
}

export interface Did {
  power: boolean;
  tested: boolean;
  hostReach: boolean;
  vmReach: boolean;
  era: boolean;
  eraSeen: boolean;
  heatAnnounced: boolean;
  heatStarted: boolean;
  heatResolved: boolean;
  heatFailed: boolean;
  upload: boolean;
  box: boolean;
  warned80: boolean;
  failShifted: boolean;
  cleanBillDay: number;
}

export interface Stats {
  delivers: number;
  cleanDelivers: number;
  ticketsClosed: number;
  ticketsBotched: number;
  revenueCents: number;
  refused: number;
}

export interface Env {
  watts: number;
  indoor: number;
  outdoor: number;
  throttle: number;
}

export interface Save {
  version: number;
  started: boolean;
  name: string;
  difficulty: Difficulty;
  guided: boolean;
  autoSlow: boolean;
  speed: Speed;
  seed: number;
  rng: number;
  seq: number;
  minute: number;
  cash: number;
  xp: number;
  level: number;
  talentPoints: number;
  talents: string[];
  reputation: number;
  techDebt: number;
  knowhow: Record<string, number>;
  checklistHides: number;
  lastSnapDay: number;
  chantierUntil: number;
  servers: Server[];
  vms: Vm[];
  forwards: Forward[];
  lines: Line[];
  orders: Order[];
  deliveries: Delivery[];
  tickets: Ticket[];
  pending: PendingTicket[];
  purchases: Purchase[];
  stock: StockItem[];
  incidents: Incident[];
  alerts: Alert[];
  log: LogLine[];
  mods: Mods;
  did: Did;
  stats: Stats;
  env: Env;
  boxIpv6: boolean;
  boxBridged: boolean;
  breakerTripped: boolean;
  rebootReadyAt: number | null;
  router: {
    owned: boolean;
    racked: boolean;
    uStart: number | null;
    powered: boolean;
    wan: string[];
    lan: boolean;
    nat: boolean;
  };
  ac: { owned: boolean; on: boolean };
  probeWired: boolean;
  backupWired: boolean;
  diskJob: DiskJob | null;
  nextOrderAt: number;
  uploadUntil: number;
  heatUntil: number;
  cashHistory: number[];
  tempHistory: number[];
  events: { thermalLatch: boolean };
}

export interface Result {
  ok: boolean;
  error?: string;
}

export interface NetChoice {
  id: string;
  title: string;
  detail: string;
  warn: boolean;
  ip: string;
  prefix: number;
  gateway: string;
  mtu: number;
  defaultRoute: boolean;
  v6: boolean;
}
