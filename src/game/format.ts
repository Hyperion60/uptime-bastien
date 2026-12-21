export function ram(mb: number): string {
  if (mb >= 1024 && mb % 512 === 0) {
    const go = mb / 1024;
    return Number.isInteger(go) ? `${go} Go` : `${go.toFixed(1)} Go`;
  }
  return `${mb} Mo`;
}

const MONTHS = [
  "janvier",
  "février",
  "mars",
  "avril",
  "mai",
  "juin",
  "juillet",
  "août",
  "septembre",
  "octobre",
  "novembre",
  "décembre",
];

export function euro(cents: number): string {
  const sign = cents < 0 ? "−" : "";
  const abs = Math.abs(Math.round(cents));
  const euros = Math.floor(abs / 100);
  const c = abs % 100;
  const body = euros.toLocaleString("fr-FR");
  if (c === 0) return `${sign}${body} €`;
  return `${sign}${body},${c.toString().padStart(2, "0")} €`;
}

export function clock(minute: number): string {
  const m = ((minute % 1440) + 1440) % 1440;
  const h = Math.floor(m / 60);
  const min = m % 60;
  return `${h.toString().padStart(2, "0")}:${min.toString().padStart(2, "0")}`;
}

export function longDate(minute: number): string {
  const dayIndex = Math.floor(minute / 1440);
  const month = ((Math.floor(dayIndex / 30) % 12) + 12) % 12;
  const day = (dayIndex % 30) + 1;
  const year = Math.floor(dayIndex / 360) + 1;
  return `${day} ${MONTHS[month]} an ${year}`;
}

export function remain(now: number, until: number): string {
  const d = Math.max(0, Math.ceil(until - now));
  if (d <= 0) return "maintenant";
  if (d < 60) return `${d} min`;
  if (d < 1440) {
    const h = Math.floor(d / 60);
    const m = d % 60;
    return m ? `${h} h ${m}` : `${h} h`;
  }
  const days = Math.floor(d / 1440);
  const h = Math.floor((d % 1440) / 60);
  return h ? `${days} j ${h} h` : `${days} j`;
}

export function wattsLabel(w: number): string {
  if (w >= 1000) {
    const k = w / 1000;
    return `${Number.isInteger(k) ? k.toFixed(0) : k.toFixed(1)} kW`;
  }
  return `${Math.round(w)} W`;
}

export function tensionLabel(debt: number): string {
  if (debt < 4) return "calme";
  if (debt < 10) return "sensible";
  if (debt < 18) return "tendue";
  return "à cran";
}
