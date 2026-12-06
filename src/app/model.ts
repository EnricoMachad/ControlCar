export type Reading = { at: string; km: number };
export type Vehicle = {
  id: string;
  brand: string;
  model: string;
  year: number;
  plate: string;
  readings: Reading[];
};
export type Kind = "expense" | "fuel" | "service" | "plan";
export type Entry = {
  id: string;
  vehicle: string;
  kind: Kind;
  title: string;
  at: string;
  amount: number;
  km?: number;
  liters?: number;
  full?: boolean;
  category?: string;
  due?: string;
  target?: number;
  plan?: string;
};
export type Garage = {
  vehicles: Vehicle[];
  entries: Entry[];
  selected: string;
};
export const empty = (): Garage => ({
  vehicles: [],
  entries: [],
  selected: "",
});
export const uid = () => crypto.randomUUID();
export const localTime = (date = new Date()) =>
  new Date(date.getTime() - date.getTimezoneOffset() * 60000)
    .toISOString()
    .slice(0, 16);
export const money = (n: number) =>
  n.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
export const number = (n: number) =>
  n.toLocaleString("pt-BR", { maximumFractionDigits: 2 });
export const dateLabel = (s: string) =>
  s
    ? s.slice(0, 10).split("-").reverse().join("/") +
      (s.length > 10 ? " " + s.slice(11, 16) : "")
    : "—";
export const timeline = (v: Vehicle, entries: Entry[]): Reading[] =>
  [
    ...v.readings,
    ...entries
      .filter((e) => e.vehicle === v.id && e.km !== undefined)
      .map((e) => ({ at: e.at, km: e.km! })),
  ].sort((a, b) => a.at.localeCompare(b.at));
export function validateTimeline(v: Vehicle, entries: Entry[]) {
  const readings = timeline(v, entries);
  if (
    readings.some(
      (r, i) =>
        i > 0 &&
        (r.km < readings[i - 1].km ||
          (r.at === readings[i - 1].at && r.km !== readings[i - 1].km)),
    )
  )
    throw Error(
      "A quilometragem deve respeitar as leituras anteriores e posteriores. No mesmo horário, informe a mesma leitura.",
    );
}
export function situation(
  p: Entry,
  entries: Entry[],
  km: number | undefined,
  today = localTime().slice(0, 10),
) {
  if (
    entries.some(
      (e) => e.kind === "service" && e.vehicle === p.vehicle && e.plan === p.id,
    )
  )
    return "Concluída";
  const days = p.due
    ? (Date.parse(p.due) - Date.parse(today)) / 86400000
    : undefined;
  const distance =
    p.target !== undefined && km !== undefined ? p.target - km : undefined;
  if (
    (days !== undefined && days < 0) ||
    (distance !== undefined && distance < 0)
  )
    return "Atrasada";
  if (
    (p.target !== undefined && distance === undefined) ||
    (days === undefined && distance === undefined)
  )
    return "Dados insuficientes";
  if (
    (days !== undefined && days <= 30) ||
    (distance !== undefined && distance <= 500)
  )
    return "Próxima do vencimento";
  return "Em dia";
}
export function maintenance(states: string[]) {
  const active = states.filter((s) => s !== "Concluída");
  if (!active.length || active.includes("Dados insuficientes")) return null;
  const score = Math.round(
    active.reduce(
      (sum, s) =>
        sum + (s === "Em dia" ? 100 : s === "Próxima do vencimento" ? 50 : 0),
      0,
    ) / active.length,
  );
  return {
    score,
    label:
      score >= 90
        ? "Excelente"
        : score >= 70
          ? "Bom"
          : score >= 50
            ? "Atenção"
            : "Manutenções prioritárias",
  };
}
export const categories = [
  "Estacionamento",
  "Pedágio",
  "Seguro",
  "Impostos e taxas",
  "Outras",
];
export const categoryOf = (e: Entry) =>
  e.kind === "fuel"
    ? "Abastecimento"
    : e.kind === "service"
      ? "Manutenção"
      : e.category || "Outras";
export const financial = (entries: Entry[]) =>
  entries.filter((e) => e.kind !== "plan" && e.amount > 0);
export const total = (rows: Entry[]) =>
  rows.reduce((s, e) => s + Math.round(e.amount * 100), 0) / 100;
export function demo(): Garage {
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  const day = localTime(yesterday).slice(0, 10);
  const due = (offset: number) => {
    const d = new Date();
    d.setDate(d.getDate() + offset);
    return localTime(d).slice(0, 10);
  };
  const vehicle = "ka";
  const fuel = (
    time: string,
    km: number,
    liters: number,
    amount: number,
    full: boolean,
  ): Entry => ({
    id: uid(),
    vehicle,
    kind: "fuel",
    title: "Abastecimento",
    at: day + "T" + time,
    km,
    liters,
    amount,
    full,
  });
  const plan = (title: string, fields: Partial<Entry>): Entry => ({
    id: uid(),
    vehicle,
    kind: "plan",
    title,
    at: "",
    amount: 0,
    ...fields,
  });
  return {
    selected: vehicle,
    vehicles: [
      {
        id: vehicle,
        brand: "Ford",
        model: "Ka",
        year: 2020,
        plate: "",
        readings: [{ at: day + "T08:00", km: 10000 }],
      },
      {
        id: "uno",
        brand: "Fiat",
        model: "Uno",
        year: 2018,
        plate: "",
        readings: [{ at: day + "T08:00", km: 34500 }],
      },
    ],
    entries: [
      fuel("08:00", 10000, 20, 120, true),
      fuel("12:00", 10150, 10, 60, false),
      {
        id: uid(),
        vehicle,
        kind: "service",
        at: day + "T17:00",
        km: 10350,
        title: "Alinhamento",
        amount: 60,
      },
      fuel("18:00", 10400, 30, 180, true),
      plan("Revisão dos freios", { target: 10300 }),
      plan("Troca de filtros", { due: due(15) }),
      plan("Troca de óleo", { target: 14500 }),
      plan("Rodízio de pneus", { target: 16000 }),
      plan("Revisão periódica", { due: due(120) }),
    ],
  };
}
