"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useId, useLayoutEffect, useState, type FormEvent } from "react";
import { useSession } from "@/components/session-provider";

type Tab = "in" | "up";

/** La URL decide la pestaña al llegar: /access?tab=signup abre CREAR CUENTA. */
export function AuthFormFromUrl() {
  return <AuthForm urlTab={useSearchParams().get("tab") === "signup" ? "up" : "in"} />;
}

/** Acceso simulado: acepta cualquier dato, y la contraseña y el correo no se guardan. */
export function AuthForm({ urlTab }: { urlTab: Tab }) {
  const router = useRouter();
  const { signIn, signOut } = useSession();
  const id = useId();
  // null = el usuario no ha elegido pestaña, así que manda la URL.
  const [chosenTab, setChosenTab] = useState<Tab | null>(null);
  const [lastUrlTab, setLastUrlTab] = useState(urlTab);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // Una URL nueva vuelve a mandar sobre la pestaña elegida, sin borrar lo escrito.
  if (urlTab !== lastUrlTab) {
    setLastUrlTab(urlTab);
    setChosenTab(null);
  }
  const tab = chosenTab ?? urlTab;

  // Next.js oculta la página al navegar en vez de desmontarla: sin esto, la contraseña seguiría escrita al volver.
  useLayoutEffect(
    () => () => {
      setChosenTab(null);
      setName("");
      setEmail("");
      setPassword("");
    },
    [],
  );

  const submit = (event: FormEvent) => {
    event.preventDefault();
    signIn(name);
    router.push("/games");
  };

  return (
    <div className="av-auth-wrap fade-in">
      <div className="auth-card">
        <div className="auth-header">
          <div className="mark" />
          <h2 className="neon-cyan">ARCADE VAULT</h2>
          <div
            className="mono"
            style={{
              fontSize: 11,
              color: "var(--ink-faint)",
              letterSpacing: "0.16em",
              marginTop: 6,
            }}
          >
            ACCESO AL SISTEMA · v2.6
          </div>
        </div>

        <div className="auth-tabs" role="group" aria-label="Tipo de acceso">
          <button
            type="button"
            className={tab === "in" ? "on" : ""}
            aria-pressed={tab === "in"}
            onClick={() => setChosenTab("in")}
          >
            INICIAR SESIÓN
          </button>
          <button
            type="button"
            className={tab === "up" ? "on" : ""}
            aria-pressed={tab === "up"}
            onClick={() => setChosenTab("up")}
          >
            CREAR CUENTA
          </button>
        </div>

        <form onSubmit={submit}>
          <div className="field">
            <label htmlFor={`${id}-name`}>Usuario</label>
            <input
              id={`${id}-name`}
              autoComplete="username"
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="px_kai"
            />
          </div>
          {tab === "up" && (
            <div className="field slide-in">
              <label htmlFor={`${id}-email`}>Correo electrónico</label>
              <input
                id={`${id}-email`}
                type="email"
                autoComplete="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="jugador@vault.gg"
              />
            </div>
          )}
          <div className="field">
            <label htmlFor={`${id}-password`}>Contraseña</label>
            <input
              id={`${id}-password`}
              type="password"
              autoComplete={tab === "in" ? "current-password" : "new-password"}
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="••••••••"
            />
          </div>

          <button className="btn lg" type="submit" style={{ width: "100%", marginTop: 8 }}>
            {tab === "in" ? "ENTRAR AL VAULT" : "CREAR Y JUGAR"}
          </button>
        </form>

        <Link
          href="/games"
          className="btn ghost"
          style={{ width: "100%", marginTop: 10 }}
          onClick={signOut}
        >
          JUGAR COMO INVITADO
        </Link>

        <div className="auth-divider">O CONTINÚA CON</div>
        {/* Decorativos: el acceso con terceros queda fuera de esta versión. */}
        <div className="social">
          <button className="btn ghost" type="button">
            ◆ GOOGLE
          </button>
          <button className="btn ghost" type="button">
            ▣ GITHUB
          </button>
        </div>

        <div
          style={{
            marginTop: 18,
            textAlign: "center",
            fontSize: 11,
            color: "var(--ink-faint)",
            letterSpacing: "0.1em",
          }}
        >
          AL ENTRAR ACEPTAS LOS TÉRMINOS DEL SALÓN ARCADE
        </div>
      </div>
    </div>
  );
}
