import { create } from "zustand";
import { createGame, setSpeed, stepMinute } from "./logic";
import { readSave, writeSave } from "./save";
import type { Difficulty, Result, Save, Speed, ViewId } from "./types";

let cursor: Save = createGame({ name: "Atelier Nord", difficulty: "normal", guided: true, seed: 1 });
cursor.started = false;

let acc = 0;
let writing = 0;
let pubAt = 0;
let trail: ReturnType<typeof setTimeout> | null = null;
let toasted = "";

function armToast() {
  toasted = cursor.alerts[0]?.id ?? "";
}

interface GameStore {
  save: Save;
  booted: boolean;
  view: ViewId;
  toast: { text: string; level: "info" | "warn" | "bad" } | null;
  resume: Speed;
  menu: boolean;
  bell: boolean;
  focusOrder: string | null;
}

export const useGame = create<GameStore>(() => ({
  save: cursor,
  booted: false,
  view: "dash",
  toast: null,
  resume: 1,
  menu: false,
  bell: false,
  focusOrder: null,
}));

function publish() {
  const fresh = cursor.alerts[0];
  if (fresh && fresh.id !== toasted) {
    toasted = fresh.id;
    useGame.setState({ save: cursor, toast: { text: fresh.text, level: fresh.level } });
    return;
  }
  useGame.setState({ save: cursor });
}

function queueWrite() {
  const now = Date.now();
  if (now - writing < 2000) return;
  writing = now;
  writeSave(cursor);
}

export function bootGame() {
  const loaded = readSave();
  if (loaded?.started) cursor = loaded;
  else {
    cursor = createGame({ name: "Atelier Nord", difficulty: "normal", guided: true, seed: 1 });
    cursor.started = false;
  }
  acc = 0;
  armToast();
  useGame.setState({ save: cursor, booted: true, view: "dash" });
}

export function beginGame(opts: { name: string; difficulty: Difficulty; guided: boolean }) {
  cursor = createGame(opts);
  acc = 0;
  armToast();
  writeSave(cursor);
  useGame.setState({
    save: cursor,
    view: "dash",
    toast: null,
    menu: false,
    focusOrder: cursor.orders.find((o) => o.status === "open")?.id ?? null,
  });
}

export function replaceGame(save: Save) {
  cursor = save;
  acc = 0;
  armToast();
  writeSave(cursor);
  useGame.setState({ save: cursor, view: "dash", menu: false, toast: null });
}

export function act(fn: (s: Save) => Result): boolean {
  const next = structuredClone(cursor);
  const result = fn(next);
  if (!result.ok) {
    useGame.setState({ toast: { text: result.error ?? "Refusé.", level: "warn" } });
    return false;
  }
  cursor = next;
  publish();
  queueWrite();
  return true;
}

export function chooseSpeed(speed: Speed) {
  if (speed > 0) useGame.setState({ resume: speed });
  else useGame.setState({ resume: cursor.speed || useGame.getState().resume || 1 });
  act((s) => setSpeed(s, speed));
}

export function togglePause() {
  if (cursor.speed === 0) chooseSpeed(useGame.getState().resume || 1);
  else chooseSpeed(0);
}

export function go(view: ViewId, focusOrder?: string | null) {
  useGame.setState({
    view,
    menu: false,
    bell: false,
    focusOrder: focusOrder === undefined ? useGame.getState().focusOrder : focusOrder,
  });
}

export function setToast(toast: string | null) {
  useGame.setState({ toast: toast ? { text: toast, level: "warn" } : null });
}

export function advance(realSeconds: number) {
  if (!cursor.started || cursor.speed === 0) return;
  acc += realSeconds;
  let guard = 0;
  let stepped = false;
  while (guard < 2880) {
    const speed = cursor.speed;
    if (!speed) break;
    const secondsPerMinute = 600 / 1440 / speed;
    if (acc < secondsPerMinute) break;
    acc -= secondsPerMinute;
    cursor = stepMinute(cursor);
    stepped = true;
    guard += 1;
  }
  if (!stepped) return;
  const now = performance.now();
  if (now - pubAt > 240) {
    pubAt = now;
    publish();
  } else if (!trail) {
    trail = setTimeout(() => {
      trail = null;
      pubAt = performance.now();
      publish();
    }, 260);
  }
  queueWrite();
}

export function flushSave() {
  if (!cursor.started) return;
  writing = Date.now();
  writeSave(cursor);
}

export function catchUp(realSeconds: number) {
  advance(Math.min(realSeconds, 600));
  publish();
  flushSave();
}
