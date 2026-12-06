import { useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  Activity,
  CarFront,
  ChevronDown,
  Fuel,
  LayoutDashboard,
  LogOut,
  Menu,
  Pencil,
  Plus,
  Receipt,
  Trash2,
  Wrench,
  X,
} from "lucide-react";
import Auth, { garageKey } from "./Auth";
import Editor, { type Edit } from "./Editor";
import Dashboard, { Badge, deadline } from "./Dashboard";
import {
  categories,
  categoryOf,
  dateLabel,
  financial,
  money,
  number,
  situation,
  timeline,
  total,
  type Entry,
  type Garage,
} from "./model";
import "./style.css";
const nav = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "veiculos", label: "Meus veículos", icon: CarFront },
  { id: "despesas", label: "Despesas", icon: Receipt },
  { id: "abastecimentos", label: "Abastecimentos", icon: Fuel },
  { id: "manutencoes", label: "Manutenções", icon: Wrench },
];
const descriptions: Record<string, string> = {
  dashboard:
    "Acompanhe as despesas, o uso e as próximas revisões do seu veículo.",
  veiculos:
    "Organize os veículos da sua garagem e suas leituras de quilometragem.",
  despesas: "Consulte os gastos do veículo e registre suas despesas diretas.",
  abastecimentos:
    "Registre o combustível, a leitura do hodômetro e o valor de cada abastecimento.",
  manutencoes:
    "Acompanhe os prazos das preventivas e o histórico de serviços realizados.",
};
const route = () => nav.find((n) => n.id === location.hash.slice(1)) ?? nav[0];
function Workspace({ id, logout }: { id: string; logout: () => void }) {
  const [g, setG] = useState<Garage>(() =>
    JSON.parse(localStorage.getItem(garageKey(id))!),
  );
  const [page, setPage] = useState(route),
    [mobile, setMobile] = useState(false),
    [edit, setEdit] = useState<Edit | null>(null),
    [notice, setNotice] = useState("");
  const [deletion, setDeletion] = useState<Edit | null>(null);
  const confirmation = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    if (deletion) confirmation.current?.showModal();
  }, [deletion]);
  const [category, setCategory] = useState(""),
    [month, setMonth] = useState("");
  useEffect(() => {
    const change = () => {
      setPage(route());
      setMobile(false);
      setEdit(null);
      setDeletion(null);
      setNotice("");
    };
    window.addEventListener("hashchange", change);
    return () => window.removeEventListener("hashchange", change);
  }, []);
  useEffect(() => {
    const sync = (event: StorageEvent) => {
      if (event.key === garageKey(id) && event.newValue) {
        setG(JSON.parse(event.newValue));
        setDeletion(null);
        setEdit(null);
      }
    };
    window.addEventListener("storage", sync);
    return () => window.removeEventListener("storage", sync);
  }, [id]);
  const v = g.vehicles.find((v) => v.id === g.selected) ?? g.vehicles[0];
  const entries = g.entries
    .filter((e) => e.vehicle === v?.id)
    .sort((a, b) => b.at.localeCompare(a.at));
  const km = v ? timeline(v, entries).at(-1)?.km : undefined;
  function save(next: Garage) {
    if (localStorage.getItem(garageKey(id)) !== JSON.stringify(g))
      throw Error("Os dados foram alterados em outra aba. Atualize a página.");
    localStorage.setItem(garageKey(id), JSON.stringify(next));
    setG(next);
  }
  function act(fn: () => void) {
    try {
      fn();
    } catch (e) {
      setNotice((e as Error).message);
    }
  }
  function remove(item: Edit) {
    const vehicle = item.type === "vehicle";
    setDeletion(null);
    act(() => {
      const vehicles = vehicle
        ? g.vehicles.filter((v) => v.id !== item.id)
        : g.vehicles;
      const entries = vehicle
        ? g.entries.filter((e) => e.vehicle !== item.id)
        : g.entries
            .filter((e) => e.id !== item.id)
            .map((e) => (e.plan === item.id ? { ...e, plan: undefined } : e));
      save({
        ...g,
        vehicles,
        entries,
        selected: vehicles.some((v) => v.id === g.selected)
          ? g.selected
          : (vehicles[0]?.id ?? ""),
      });
      setNotice("Exclusão concluída.");
    });
  }
  function actions(item: Edit, label: string) {
    return (
      <div className="actions">
        <button
          className="icon"
          aria-label={"Editar " + label}
          onClick={() => setEdit(item)}
        >
          <Pencil size={16} />
        </button>
        <button
          className="icon danger"
          aria-label={"Excluir " + label}
          onClick={() => setDeletion(item)}
        >
          <Trash2 size={16} />
        </button>
      </div>
    );
  }
  function add(type: Edit["type"], label: string) {
    return (
      <button className="primary" onClick={() => setEdit({ type })}>
        <Plus size={16} />
        {label}
      </button>
    );
  }
  function history(
    title: string,
    rows: Entry[],
    mode: "money" | "fuel" | "service" | "plan",
  ) {
    const headers = {
      money: ["Data e hora", "Descrição", "Categoria", "Valor"],
      fuel: ["Data e hora", "Hodômetro", "Litros", "Tanque", "Valor"],
      service: ["Serviço", "Data e hora", "Hodômetro", "Valor"],
      plan: ["Manutenção", "Vencimento", "Situação"],
    }[mode];
    return (
      <section className="panel">
        <div className="section-head">
          <h2>{title}</h2>
          <small>{rows.length} registro(s)</small>
        </div>
        {rows.length ? (
          <div className="scroll">
            <table>
              <thead>
                <tr>
                  {headers.map((h) => (
                    <th key={h}>{h}</th>
                  ))}
                  <th>Ações</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((e) => {
                  const cells =
                    mode === "money"
                      ? [
                          dateLabel(e.at),
                          e.title,
                          categoryOf(e),
                          money(e.amount),
                        ]
                      : mode === "fuel"
                        ? [
                            dateLabel(e.at),
                            number(e.km!) + " km",
                            number(e.liters!) + " L",
                            e.full ? "Cheio" : "Parcial",
                            money(e.amount),
                          ]
                        : mode === "service"
                          ? [
                              e.title,
                              dateLabel(e.at),
                              number(e.km!) + " km",
                              money(e.amount),
                            ]
                          : [
                              e.title,
                              deadline(e),
                              <Badge status={situation(e, entries, km)} />,
                            ];
                  return (
                    <tr key={e.id}>
                      {cells.map((c, i) => (
                        <td key={i} data-label={headers[i]}>{c}</td>
                      ))}
                      <td data-label="Ações">{actions({ type: e.kind, id: e.id }, e.title)}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        ) : (
          <p>Nenhum registro para exibir.</p>
        )}
      </section>
    );
  }
  const expenses = financial(entries).filter(
    (e) => (!category || categoryOf(e) === category) && e.at.startsWith(month),
  );
  const heading = (
    <div>
      <h1>{page.label}</h1>
      <p>{descriptions[page.id]}</p>
    </div>
  );
  const vehicleFilter = v && (
    <label className="filter-field">
      <span>Veículo</span>
      <span>
        <CarFront size={17} />
        <select
          value={v.id}
          onChange={(e) =>
            act(() => save({ ...g, selected: e.target.value }))
          }
        >
          {g.vehicles.map((x) => (
            <option key={x.id} value={x.id}>
              {x.brand} {x.model} · {x.year}
              {x.plate ? " · " + x.plate : ""}
            </option>
          ))}
        </select>
        <ChevronDown size={14} />
      </span>
    </label>
  );
  return (
    <div className="shell">
      <aside className={mobile ? "open" : ""}>
        <div className="brand">
          <span className="wordmark">Control<span>Car</span></span>
          <button
            className="mobile-close"
            onClick={() => setMobile(false)}
            aria-label="Fechar menu"
          >
            <X />
          </button>
        </div>
        <nav aria-label="Menu principal">
          {nav.map((n) => (
            <a
              key={n.id}
              href={"#" + n.id}
              aria-current={n.id === page.id ? "page" : undefined}
              onClick={() => setMobile(false)}
            >
              <n.icon size={19} />
              {n.label}
            </a>
          ))}
        </nav>
        <div className="account">
          <small>Perfil demonstrativo</small>
          <b>{id === "demo" ? "Garagem de exemplo" : id}</b>
          <button onClick={logout}>
            <LogOut size={16} />
            Sair
          </button>
        </div>
      </aside>
      {mobile && (
        <button
          className="overlay"
          aria-label="Fechar navegação"
          onClick={() => setMobile(false)}
        />
      )}
      <main className="workspace">
        <header className="topbar">
          <div>
            <button
              className="menu"
              onClick={() => setMobile(true)}
              aria-label="Abrir menu"
            >
              <Menu />
            </button>
            <span>Garagem</span>
            <span className="slash">/</span>
            <b>{page.label}</b>
          </div>
          <span className="demo-mark">
            <i />
            Demonstração local
          </span>
        </header>
        <div className="content">
          {(page.id !== "dashboard" || !v) && <div className="page-head">
            {heading}
            {page.id === "veiculos"
              ? add("vehicle", "Novo veículo")
              : page.id !== "dashboard" && vehicleFilter}
          </div>}
          {notice && (
            <div role="status" className="notice">
              {notice}
              <button
                className="icon"
                aria-label="Dispensar aviso"
                onClick={() => setNotice("")}
              >
                <X size={14} />
              </button>
            </div>
          )}
          {page.id === "veiculos" ? (
            <section className="panel">
              <div className="section-head">
                <h2>
                  <CarFront />
                  Veículos cadastrados
                </h2>
                <small>{g.vehicles.length} veículo(s)</small>
              </div>
              {g.vehicles.length ? (
                <div className="scroll">
                  <table>
                    <thead>
                      <tr>
                        {[
                          "Marca e modelo",
                          "Ano",
                          "Placa",
                          "Quilometragem",
                          "Ações",
                        ].map((h) => (
                          <th key={h}>{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {g.vehicles.map((x) => (
                        <tr key={x.id}>
                          <td data-label="Marca e modelo">
                            {x.brand} {x.model}
                          </td>
                          <td data-label="Ano">{x.year}</td>
                          <td data-label="Placa">{x.plate || "—"}</td>
                          <td data-label="Quilometragem">
                            {number(timeline(x, g.entries).at(-1)!.km)} km
                          </td>
                          <td data-label="Ações">
                            {actions(
                              { type: "vehicle", id: x.id },
                              x.brand + " " + x.model,
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <p>
                  Sua garagem ainda está vazia. Cadastre seu primeiro veículo.
                </p>
              )}
            </section>
          ) : !v ? (
            <section className="panel">
              <CarFront />
              <h2>Cadastre seu primeiro veículo</h2>
              <p>
                Os gastos e as manutenções serão associados ao veículo
                selecionado.
              </p>
              {add("vehicle", "Novo veículo")}
            </section>
          ) : (
            <>
              {page.id === "dashboard" && (
                <Dashboard key={v.id} vehicle={v} entries={entries} vehicleFilter={vehicleFilter} heading={heading} />
              )}
              {page.id === "despesas" && (
                <>
                  <div className="toolbar">
                    <label>
                      Categoria
                      <select
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                      >
                        <option value="">Todas</option>
                        {[...categories, "Abastecimento", "Manutenção"].map(
                          (c) => (
                            <option key={c}>{c}</option>
                          ),
                        )}
                      </select>
                    </label>
                    <label>
                      Mês
                      <input
                        type="month"
                        value={month}
                        onChange={(e) => setMonth(e.target.value)}
                      />
                    </label>
                    {add("expense", "Nova despesa")}
                  </div>
                  <div className="total">
                    <Receipt />
                    Total de despesas<strong>{money(total(expenses))}</strong>
                  </div>
                  {history("Histórico financeiro", expenses, "money")}
                </>
              )}
              {page.id === "abastecimentos" && (
                <>
                  <div className="toolbar">
                    {add("fuel", "Novo abastecimento")}
                    <a href="#dashboard">
                      <Activity size={16} />
                      Ver indicadores
                    </a>
                  </div>
                  {history(
                    "Histórico de abastecimentos",
                    entries.filter((e) => e.kind === "fuel"),
                    "fuel",
                  )}
                </>
              )}
              {page.id === "manutencoes" && (
                <>
                  <div className="toolbar">
                    {add("plan", "Programar preventiva")}
                    {add("service", "Registrar serviço")}
                  </div>
                  {history(
                    "Manutenções preventivas",
                    entries.filter((e) => e.kind === "plan"),
                    "plan",
                  )}
                  {history(
                    "Serviços realizados",
                    entries.filter((e) => e.kind === "service"),
                    "service",
                  )}
                </>
              )}
            </>
          )}
        </div>
      </main>
      {deletion && (
        <dialog ref={confirmation} onCancel={() => setDeletion(null)} aria-labelledby="delete-title">
          <h2 id="delete-title">{deletion.type === "vehicle" ? "Excluir veículo?" : "Excluir registro?"}</h2>
          <p className="confirm-copy">
            {deletion.type === "vehicle"
              ? `O veículo e todos os ${g.entries.filter((e) => e.vehicle === deletion.id).length} registros associados serão excluídos.`
              : "Os totais e as situações serão recalculados."}
          </p>
          <footer>
            <button autoFocus className="secondary" onClick={() => setDeletion(null)}>Cancelar</button>
            <button className="primary destructive" onClick={() => remove(deletion)}>Excluir</button>
          </footer>
        </dialog>
      )}
      {edit && (
        <Editor
          edit={edit}
          garage={g}
          close={() => setEdit(null)}
          save={(next) => {
            save(next);
            setNotice("Registro salvo.");
          }}
        />
      )}
    </div>
  );
}
function App() {
  const [id, setId] = useState(() => {
    const current = sessionStorage.getItem("controlcar.perfil");
    return current && localStorage.getItem(garageKey(current)) ? current : "";
  });
  return id ? (
    <Workspace
      id={id}
      logout={() => {
        sessionStorage.removeItem("controlcar.perfil");
        setId("");
        location.hash = "";
      }}
    />
  ) : (
    <Auth
      enter={(id) => {
        sessionStorage.setItem("controlcar.perfil", id);
        setId(id);
        location.hash = "dashboard";
      }}
    />
  );
}
createRoot(document.getElementById("root")!).render(<App />);
