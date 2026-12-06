import { useState, type FormEvent } from "react";
import { demo, empty } from "./model";

export const garageKey = (id: string) => "controlcar.garagem.v1." + id;
export default function Auth({ enter }: { enter: (id: string) => void }) {
  const [signup, setSignup] = useState(false),
    [error, setError] = useState("");
  function access(id: string, create: boolean) {
    const key = garageKey(id);
    if (create && localStorage.getItem(key))
      throw Error("Este perfil já existe neste navegador.");
    if (!localStorage.getItem(key)) {
      if (!create && id !== "demo")
        throw Error(
          "Perfil não encontrado neste navegador. Cadastre um perfil demonstrativo.",
        );
      localStorage.setItem(
        key,
        JSON.stringify(id === "demo" ? demo() : empty()),
      );
    }
    enter(id);
  }
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const f = new FormData(event.currentTarget),
      password = f.get("password");
    try {
      if (password !== "controlcar")
        throw Error(
          "Use a senha pública de demonstração indicada no formulário.",
        );
      if (signup && password !== f.get("repeat"))
        throw Error("A confirmação deve coincidir com a senha demonstrativa.");
      access(String(f.get("email")).trim().toLowerCase(), signup);
    } catch (e) {
      setError((e as Error).message);
    }
  }
  return (
    <main className="auth">
      <section className="auth-info">
        <div className="brand">
          <span className="wordmark">Control<span>Car</span></span>
        </div>
        <div>
          <h1>Quanto custa<br />rodar <em>cada km?</em></h1>
          <p>Registre o valor na bomba e a leitura do hodômetro. Consulte o custo por quilômetro e veja quando vence a próxima revisão.</p>
        </div>
        <span>Projeto acadêmico · PUC Minas</span>
      </section>
      <section className="auth-side">
        <div className="auth-card">
          <h2>{signup ? "Cadastrar perfil" : "Acessar o ControlCar"}</h2>
          <p>
            A garagem de exemplo começa com um Ford Ka e um Fiat Uno. Entre para consultar os registros.
          </p>
          <button
            className="secondary wide"
            onClick={() => {
              try {
                access("demo", false);
              } catch (e) {
                setError((e as Error).message);
              }
            }}
          >
            Explorar garagem de exemplo
          </button>
          <div className="auth-divider">ou use seu perfil local</div>
          <form onSubmit={submit} key={String(signup)}>
            <label>
              E-mail fictício
              <input
                name="email"
                type="email"
                placeholder="voce@exemplo.com"
                autoComplete="off"
                required
              />
            </label>
            <label>
              Senha demonstrativa
              <input
                name="password"
                aria-describedby="password-hint"
                type="password"
                autoComplete="off"
                required
              />
            </label>
            <small id="password-hint">Use a senha pública <strong>controlcar</strong>. Seus registros ficam neste navegador.</small>
            {signup && (
              <label>
                Confirmar senha
                <input
                  name="repeat"
                  type="password"
                  autoComplete="off"
                  required
                />
              </label>
            )}
            {error && <p role="alert">{error}</p>}
            <button className="primary">
              {signup ? "Cadastrar e entrar" : "Entrar"}
            </button>
          </form>
          <button
            className="link"
            onClick={() => {
              setSignup(!signup);
              setError("");
            }}
          >
            {signup ? "Já tenho um perfil" : "Criar perfil demonstrativo"}
          </button>
        </div>
      </section>
    </main>
  );
}
