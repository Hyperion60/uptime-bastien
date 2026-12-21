import { createGame, deliver, diagnoseVm, powerServer, probeVm, serviceOk, stepMinute } from "./logic.ts";
import type { Save } from "./types.ts";

function play(start: Save, minutes: number): Save {
  let s = start;
  s.speed = 1;
  for (let i = 0; i < minutes; i++) s = stepMinute(s);
  return s;
}

function assert(cond: boolean, msg: string) {
  if (!cond) throw new Error(msg);
}

const seed = { name: "Test", difficulty: "normal" as const, guided: true, seed: 7 };
let s = createGame(seed);
const host = s.servers[0]!;
powerServer(s, host.id, true);
assert(s.servers[0]!.powered, "power");
assert(!s.breakerTripped, "no trip");

const { applyChoice, addForward, installHyper, createVm } = await import("./logic.ts");

applyChoice(s, "host", host.id, "lan", false);
addForward(s, { lineId: "line-ftth", extPort: 22, destIp: s.servers[0]!.ip, destPort: 22 });
installHyper(s, host.id);
s = play(s, 45);
assert(s.servers[0]!.hypervisor, "hyper installed");

createVm(s, { hostId: host.id, name: "web-1", vcpu: 1, ramMb: 1024, diskGb: 20, image: "web", port: 80, oversell: false });
s = play(s, 20);
const vm = s.vms[0]!;
assert(vm.status === "running", "vm running");
const order = s.orders.find((o) => o.status === "open")!;
applyChoice(s, "vm", vm.id, "lan", true);
addForward(s, { lineId: "line-ftth", extPort: 80, destIp: vm.ip, destPort: 80 });
const probe = probeVm(s, vm.id, order);
assert(serviceOk(probe.issues), `service should pass: ${probe.issues.join(",")}`);
const cash = s.cash;
deliver(s, order.id, vm.id, true);
assert(s.cash === cash + order.setupCents, "paid");
assert(s.deliveries.length === 1, "delivery");
assert(s.pending.length === 0, "no ticket pending");

vm.mtu = 1500;
vm.ip = "45.80.12.2";
vm.prefix = 29;
vm.gateway = "45.80.12.1";
vm.defaultRoute = true;
s.lines.push({
  id: "line-tun",
  kind: "tunnel",
  name: "Tunnel",
  status: "active",
  monthlyCents: 1800,
  downUntil: 0,
  publicIp: "",
  blockBase: "45.80.12.0",
  prefix: 29,
  gateway: "45.80.12.1",
  usable: ["45.80.12.2", "45.80.12.3", "45.80.12.4", "45.80.12.5", "45.80.12.6"],
  prefixRep: 58,
  mtu: 1420,
  port25: true,
  routed: true,
  role: "primary",
});
const bad = diagnoseVm(s, vm);
assert(bad.includes("mtu"), `mtu missing: ${bad.join(",")}`);
assert(!bad.includes("not_routed"), "routed");
const p2 = probeVm(s, vm.id);
assert(p2.ping && !p2.service && !p2.big, "ping ok http fail");

s.servers[0]!.watts = 4000;
s.servers[0]!.powered = true;
powerServer(s, s.servers[0]!.id, true);
assert(s.breakerTripped, "breaker");

let day = s;
for (let i = 0; i < 20 * 1440; i++) day = stepMinute(day);
assert(day.minute > s.minute, "time moved");
console.log("selfcheck ok", day.cash, day.orders.length, day.incidents.map((i) => i.kind).join(","));
