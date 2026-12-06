import { useEffect, useRef, useState, type FormEvent } from "react";
import { X } from "lucide-react";
import {
  categories,
  localTime,
  timeline,
  uid,
  validateTimeline,
  type Kind,
  type Vehicle,
  type Entry,
  type Garage,
} from "./model";
export type Edit = { type: Kind | "vehicle"; id?: string };
const names = {
  vehicle: "veículo",
  expense: "despesa",
  fuel: "abastecimento",
  service: "serviço realizado",
  plan: "manutenção preventiva",
};
type Props = {
  edit: Edit;
  garage: Garage;
  close: () => void;
  save: (g: Garage) => void;
};
export default function Editor({ edit, garage, close, save }: Props) {
  const { type, id } = edit,
    vehicle = garage.vehicles.find(
      (v) => v.id === (type === "vehicle" ? id : garage.selected),
    ),
    old = garage.entries.find((e) => e.id === id);
  const latest = vehicle ? timeline(vehicle, garage.entries).at(-1) : undefined;
  const [error, setError] = useState("");
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = dialog.current!;
    d.showModal();
    return () => d.close();
  }, []);
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const f = new FormData(event.currentTarget),
      val = (k: string) => String(f.get(k) ?? "").trim(),
      num = (k: string) => Number(val(k));
    try {
      let next: Garage;
      if (type === "vehicle") {
        if (!val("brand") || !val("model"))
          throw Error("Informe marca e modelo.");
        const reading = { at: val("at"), km: num("km") };
        const readings = [...(vehicle?.readings ?? [])];
        if (!latest || latest.at !== reading.at || latest.km !== reading.km)
          readings.push(reading);
        const v: Vehicle = {
          id: id ?? uid(),
          brand: val("brand"),
          model: val("model"),
          plate: val("plate").toUpperCase(),
          year: num("year"),
          readings,
        };
        validateTimeline(v, garage.entries);
        next = {
          ...garage,
          vehicles: id
            ? garage.vehicles.map((x) => (x.id === id ? v : x))
            : [...garage.vehicles, v],
          selected: v.id,
        };
      } else {
        if (!vehicle) throw Error("Selecione um veículo.");
        if (type !== "fuel" && !val("title"))
          throw Error("Informe uma descrição.");
        const entry: Entry = {
          id: id ?? uid(),
          vehicle: vehicle.id,
          kind: type,
          title: type === "fuel" ? "Abastecimento" : val("title"),
          at: val("at"),
          amount: num("amount"),
        };
        if (type === "expense") entry.category = val("category");
        if (type === "fuel" || type === "service") entry.km = num("km");
        if (type === "fuel") {
          entry.liters = num("liters");
          entry.full = val("tank") === "full";
        }
        if (type === "service") entry.plan = val("plan") || undefined;
        if (type === "plan") {
          entry.due = val("due") || undefined;
          entry.target = val("target") ? num("target") : undefined;
          if (!entry.due && entry.target === undefined)
            throw Error(
              "Informe uma data prevista ou uma quilometragem de vencimento.",
            );
        }
        const entries = id
          ? garage.entries.map((e) => (e.id === id ? entry : e))
          : [...garage.entries, entry];
        validateTimeline(vehicle, entries);
        next = { ...garage, entries };
      }
      save(next);
      close();
    } catch (e) {
      setError((e as Error).message);
    }
  }
  const when = type === "vehicle" ? latest?.at : old?.at;
  return (
    <dialog ref={dialog} onCancel={close} aria-labelledby="editor-title">
      <header>
        <h2 id="editor-title">
          {id ? "Editar" : "Cadastrar"} {names[type]}
        </h2>
        <button aria-label="Fechar" onClick={close} className="icon">
          <X size={18} />
        </button>
      </header>
      <form onSubmit={submit}>
        {type === "vehicle" ? (
          <>
            <div className="pair">
              <label>
                Marca
                <input
                  name="brand"
                  required
                  maxLength={60}
                  defaultValue={vehicle?.brand}
                />
              </label>
              <label>
                Modelo
                <input
                  name="model"
                  required
                  maxLength={60}
                  defaultValue={vehicle?.model}
                />
              </label>
            </div>
            <div className="pair">
              <label>
                Ano
                <input
                  type="number"
                  name="year"
                  required
                  min="1886"
                  max={new Date().getFullYear() + 1}
                  defaultValue={vehicle?.year}
                />
              </label>
              <label>
                Placa (opcional)
                <input
                  name="plate"
                  maxLength={9}
                  defaultValue={vehicle?.plate}
                />
              </label>
            </div>
          </>
        ) : (
          type !== "fuel" && (
            <label>
              Descrição
              <input
                name="title"
                maxLength={120}
                required
                defaultValue={old?.title}
              />
            </label>
          )
        )}
        {type === "expense" && (
          <label>
            Categoria
            <select name="category" defaultValue={old?.category}>
              {categories.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </label>
        )}
        {type !== "plan" && (
          <label>
            Data e hora{type === "vehicle" ? " da leitura" : ""}
            <input
              type="datetime-local"
              name="at"
              required
              max={localTime()}
              defaultValue={when || localTime()}
            />
          </label>
        )}
        {["vehicle", "fuel", "service"].includes(type) && (
          <label>
            Quilometragem (km)
            <input
              name="km"
              type="number"
              min="0"
              max="99999999"
              required
              defaultValue={type === "vehicle" ? latest?.km : old?.km}
            />
          </label>
        )}
        {type === "fuel" && (
          <div className="pair">
            <label>
              Litros
              <input
                name="liters"
                type="number"
                required
                min=".001"
                step=".001"
                max="99999"
                defaultValue={old?.liters}
              />
            </label>
            <label>
              Tanque
              <select name="tank" defaultValue={old?.full ? "full" : "partial"}>
                <option value="partial">Parcial</option>
                <option value="full">Cheio</option>
              </select>
            </label>
          </div>
        )}
        {["expense", "service", "fuel"].includes(type) && (
          <label>
            Valor pago (R$){type === "service" ? " · opcional" : ""}
            <input
              name="amount"
              type="number"
              min={type === "service" ? 0 : 0.01}
              max="999999999"
              step=".01"
              required={type !== "service"}
              defaultValue={old?.amount}
            />
          </label>
        )}
        {type === "plan" && (
          <>
            <p>
              Informe pelo menos um prazo. Quando houver dois, prevalece o mais
              urgente.
            </p>
            <label>
              Data prevista
              <input name="due" type="date" defaultValue={old?.due} />
            </label>
            <label>
              Quilometragem de vencimento (km)
              <input
                type="number"
                name="target"
                min="0"
                max="99999999"
                defaultValue={old?.target}
              />
            </label>
          </>
        )}
        {type === "service" && (
          <label>
            Preventiva atendida
            <select name="plan" defaultValue={old?.plan ?? ""}>
              <option value="">Serviço independente</option>
              {garage.entries
                .filter((p) => p.vehicle === vehicle?.id && p.kind === "plan")
                .map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.title}
                  </option>
                ))}
            </select>
          </label>
        )}
        {error && <p role="alert">{error}</p>}
        <footer>
          <button type="button" className="secondary" onClick={close}>
            Cancelar
          </button>
          <button className="primary">Salvar</button>
        </footer>
      </form>
    </dialog>
  );
}
