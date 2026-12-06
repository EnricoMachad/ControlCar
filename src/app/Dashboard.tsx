import { useState, type ReactNode } from "react";
import {
  Wallet,
  Fuel,
  Wrench,
  Receipt,
  Gauge,
  ShieldCheck,
  CalendarDays,
  ChevronDown,
  ClipboardList,
} from "lucide-react";
import {
  dateLabel,
  financial,
  localTime,
  maintenance,
  money,
  number,
  situation,
  timeline,
  total,
  type Entry,
  type Vehicle,
} from "./model";
export function Badge({ status }: { status: string }) {
  const color =
    status === "Atrasada"
      ? "red"
      : status === "Próxima do vencimento"
        ? "amber"
        : status === "Dados insuficientes"
          ? "gray"
          : "green";
  return (
    <span className={"badge " + color}>
      <i />
      {status}
    </span>
  );
}
export const deadline = (p: Entry) =>
  [
    p.due ? dateLabel(p.due) : "",
    p.target !== undefined ? number(p.target) + " km" : "",
  ]
    .filter(Boolean)
    .join(" · ");
export default function Dashboard({
  vehicle,
  entries,
  heading,
  vehicleFilter,
}: {
  vehicle: Vehicle;
  entries: Entry[];
  heading: ReactNode;
  vehicleFilter: ReactNode;
}) {
  const [period, setPeriod] = useState("all"),
    [confirmed, setConfirmed] = useState(""),
    [start, setStart] = useState(""),
    [end, setEnd] = useState("");
  const today = localTime().slice(0, 10);
  const rows = financial(entries).filter(
    (e) =>
      period === "all" ||
      e.at.startsWith(period === "today" ? today : today.slice(0, 7)),
  );
  const readings = timeline(vehicle, entries),
    current = readings.at(-1)?.km;
  const times = [...new Map(readings.map((r) => [r.at, r])).values()];
  const first = times.find((r) => r.at === start) ?? times[0],
    last = times.find((r) => r.at === end) ?? times.at(-1);
  const dist = first && last ? last.km - first.km : 0;
  const cost =
    first && last && dist > 0
      ? total(
          financial(entries).filter((e) => e.at > first.at && e.at <= last.at),
        ) / dist
      : null;
  const fuels = entries
    .filter((e) => e.kind === "fuel")
    .sort((a, b) => a.at.localeCompare(b.at));
  const full = fuels.filter((e) => e.full),
    opening = full.at(-2),
    closing = full.at(-1);
  const interval =
    opening && closing
      ? fuels.filter((e) => e.at > opening.at && e.at <= closing.at)
      : [];
  const liters = interval.reduce((s, e) => s + (e.liters ?? 0), 0),
    delta = (closing?.km ?? 0) - (opening?.km ?? 0);
  const signature = JSON.stringify([opening, interval]);
  const ambiguous =
    opening &&
    closing &&
    [opening.at, closing.at].some(
      (at) => fuels.filter((e) => e.at === at).length > 1,
    );
  const eligible = delta > 0 && liters > 0 && !ambiguous;
  const plans = entries
    .filter((e) => e.kind === "plan")
    .map((p) => ({ p, status: situation(p, entries, current) }));
  const index = maintenance(plans.map((p) => p.status)),
    pending = plans
      .filter(
        (x) => x.status === "Atrasada" || x.status === "Próxima do vencimento",
      )
      .sort((a, b) => a.status.localeCompare(b.status));
  const cards = [
    { title: "Despesas totais", value: total(rows), Icon: Wallet },
    {
      title: "Abastecimentos",
      value: total(rows.filter((e) => e.kind === "fuel")),
      Icon: Fuel,
    },
    {
      title: "Manutenções",
      value: total(rows.filter((e) => e.kind === "service")),
      Icon: Wrench,
    },
    {
      title: "Outras despesas",
      value: total(rows.filter((e) => e.kind === "expense")),
      Icon: Receipt,
    },
  ];
  return (
    <>
      <header className="page-head">
          {heading}
          <div className="filters">
            {vehicleFilter}
            <label className="filter-field">
              <span>Período financeiro</span>
              <span>
                <CalendarDays size={17} />
                <select
                  aria-label="Período financeiro"
                  value={period}
                  onChange={(e) => setPeriod(e.target.value)}
                >
                  <option value="all">Todo o período</option>
                  <option value="month">Este mês</option>
                  <option value="today">Hoje</option>
                </select>
                <ChevronDown size={14} />
              </span>
            </label>
          </div>
      </header>
      <section aria-label="Resumo financeiro">
        <div className="metrics">
          {cards.map(({ title, value, Icon }, i) => (
            <div
              key={title}
              className={"metric " + (i === 0 ? "featured" : "")}
            >
              <Icon size={21} />
              <span>{title}</span>
              <strong>{money(value)}</strong>
            </div>
          ))}
        </div>
      </section>
      <div className="split">
        <section className="panel">
          <h2>
            <Gauge />
            Indicadores de utilização
          </h2>
          <div className="stat">
            <span>Consumo médio</span>
            <b>
              {eligible && confirmed === signature
                ? number(delta / liters) + " km/L"
                : "Dados insuficientes"}
            </b>
          </div>
          {eligible ? (
            <>
              <small>
                {dateLabel(opening!.at)} até {dateLabel(closing!.at)} ·{" "}
                {number(delta)} km / {number(liters)} L
              </small>
              <label className="check">
                <input
                  type="checkbox"
                  checked={confirmed === signature}
                  onChange={(e) =>
                    setConfirmed(e.target.checked ? signature : "")
                  }
                />
                Registrei todos os abastecimentos do intervalo.
              </label>
            </>
          ) : (
            <small>
              São necessários dois tanques cheios em horários distintos, com
              distância e volume positivos.
            </small>
          )}
          <div className="stat ruled">
            <span>Custo por quilômetro</span>
            <b>{cost === null ? "Dados insuficientes" : money(cost) + "/km"}</b>
          </div>
          <details>
            <summary>Intervalo do custo por km</summary>
            <div className="pair">
              {[
                { label: "Leitura inicial", value: first?.at, set: setStart },
                { label: "Leitura final", value: last?.at, set: setEnd },
              ].map((x) => (
                <label key={x.label}>
                  {x.label}
                  <select
                    value={x.value}
                    onChange={(e) => x.set(e.target.value)}
                  >
                    {times.map((r) => (
                      <option key={r.at} value={r.at}>
                        {dateLabel(r.at)} · {number(r.km)} km
                      </option>
                    ))}
                  </select>
                </label>
              ))}
            </div>
            <small>
              Considera os gastos após a leitura inicial até a leitura final,
              inclusive. A distância deve ser positiva.
            </small>
          </details>
        </section>
        <section className="panel">
          <h2>
            <ShieldCheck />
            Índice de manutenção
          </h2>
          {index ? (
            <div className="index-body">
              <div className="dial" role="meter" aria-label="Índice de manutenção" aria-valuemin={0} aria-valuemax={100} aria-valuenow={index.score}>
                <svg viewBox="0 0 100 100" aria-hidden="true">
                  <circle cx="50" cy="50" r="44" />
                  {index.score > 0 && <circle className="dial-value" cx="50" cy="50" r="44" pathLength="100" strokeDasharray={`${index.score} 100`} />}
                </svg>
                <strong>{index.score}<small>/ 100</small></strong>
              </div>
              <div><b>{index.label}</b><p>Regularidade das manutenções cadastradas.</p></div>
            </div>
          ) : (
            <p>
              Dados insuficientes.{" "}
              {plans.some((x) => x.status === "Dados insuficientes")
                ? "Há prazos sem leitura suficiente."
                : "Cadastre uma preventiva com prazo ativo."}
            </p>
          )}
          <small>
            Indicador informativo.
            Não constitui diagnóstico mecânico nem garantia de segurança.
          </small>
        </section>
      </div>
      <section className="panel">
        <div className="section-head">
          <h2>
            <ClipboardList />
            Manutenções pendentes
          </h2>
          <a href="#manutencoes">Ver manutenções →</a>
        </div>
        {pending.length ? (
          <div className="scroll">
            <table>
              <thead>
                <tr>
                  <th>Manutenção</th>
                  <th>Vencimento</th>
                  <th>Situação</th>
                </tr>
              </thead>
              <tbody>
                {pending.map(({ p, status }) => (
                  <tr key={p.id}>
                    <td data-label="Manutenção">{p.title}</td>
                    <td data-label="Vencimento">{deadline(p)}</td>
                    <td data-label="Situação">
                      <Badge status={status} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p>Nenhuma manutenção próxima do vencimento ou atrasada.</p>
        )}
      </section>
    </>
  );
}
