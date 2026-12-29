export type User = {
  /** En mayúsculas, máximo 10 caracteres */
  name: string;
};

export type SavedScore = {
  /** Game.id */
  game: string;
  score: number;
  name: string;
  /** Date.now() */
  at: number;
};

const USER_KEY = "av_user";
const SCORES_KEY = "av_scores";

// localStorage puede estar bloqueado, lleno o tener datos ilegibles:
// leer equivale entonces a no tener datos, y escribir no hace nada.
function read(key: string): unknown {
  try {
    return JSON.parse(localStorage.getItem(key) ?? "null");
  } catch {
    return null;
  }
}

function write(key: string, value: unknown) {
  try {
    if (value === null) localStorage.removeItem(key);
    else localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // La interfaz sigue funcionando, solo que sin conservar el dato.
  }
}

export function readUser(): User | null {
  const value = read(USER_KEY);
  if (typeof value !== "object" || value === null || !("name" in value)) return null;
  return typeof value.name === "string" ? { name: value.name } : null;
}

export function writeUser(user: User | null) {
  write(USER_KEY, user);
}

export function addScore(entry: Omit<SavedScore, "at">) {
  const saved = read(SCORES_KEY);
  const scores: SavedScore[] = Array.isArray(saved) ? saved : [];
  write(SCORES_KEY, [...scores, { ...entry, at: Date.now() }]);
}
