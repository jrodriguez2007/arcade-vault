"use client";

import { createContext, useContext, useMemo, useSyncExternalStore, type ReactNode } from "react";
import { readUser, writeUser, type User } from "@/lib/storage";

type Session = {
  user: User | null;
  /** Sesión simulada: acepta cualquier nombre. Vacío equivale a PLAYER1. */
  signIn: (name: string) => void;
  signOut: () => void;
};

// La sesión vive en memoria, así que funciona aunque localStorage falle.
// undefined = todavía no se ha leído localStorage.
let currentUser: User | null | undefined;
const listeners = new Set<() => void>();

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function getUser() {
  if (currentUser === undefined) currentUser = readUser();
  return currentUser;
}

// El servidor no conoce la sesión: se hidrata siempre sin usuario.
function getServerUser() {
  return null;
}

function setUser(user: User | null) {
  currentUser = user;
  writeUser(user);
  listeners.forEach((listener) => listener());
}

function signIn(name: string) {
  setUser({ name: (name.trim() || "PLAYER1").toUpperCase().slice(0, 10) });
}

function signOut() {
  setUser(null);
}

const SessionContext = createContext<Session | null>(null);

export function SessionProvider({ children }: { children: ReactNode }) {
  const user = useSyncExternalStore(subscribe, getUser, getServerUser);
  const session = useMemo(() => ({ user, signIn, signOut }), [user]);

  return <SessionContext value={session}>{children}</SessionContext>;
}

export function useSession() {
  const session = useContext(SessionContext);
  if (!session) throw new Error("useSession debe usarse dentro de <SessionProvider>");
  return session;
}
