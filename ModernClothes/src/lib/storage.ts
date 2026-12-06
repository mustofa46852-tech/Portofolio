/** Safe wrappers: storage can be missing, blocked or full (private mode, quota). Never throws. */
type Area = "local" | "session";

function getArea(area: Area): Storage | null {
  try {
    const s = area === "local" ? window.localStorage : window.sessionStorage;
    const probe = "__mc_probe__";
    s.setItem(probe, "1");
    s.removeItem(probe);
    return s;
  } catch {
    return null;
  }
}

export function storageAvailable(area: Area = "local"): boolean {
  return getArea(area) !== null;
}

export function safeGet(key: string, area: Area = "local"): string | null {
  try {
    return getArea(area)?.getItem(key) ?? null;
  } catch {
    return null;
  }
}

export function safeSet(key: string, value: string, area: Area = "local"): boolean {
  try {
    const s = getArea(area);
    if (!s) return false;
    s.setItem(key, value);
    return true;
  } catch {
    return false;
  }
}

export function safeRemove(key: string, area: Area = "local"): boolean {
  try {
    const s = getArea(area);
    if (!s) return false;
    s.removeItem(key);
    return true;
  } catch {
    return false;
  }
}

export type ReadStatus = "ok" | "empty" | "corrupt" | "unavailable";

export function readJson<T>(
  key: string,
  parse: (raw: unknown) => T | null,
  area: Area = "local",
): { value: T | null; status: ReadStatus } {
  if (!storageAvailable(area)) return { value: null, status: "unavailable" };
  const raw = safeGet(key, area);
  if (raw === null) return { value: null, status: "empty" };
  try {
    const value = parse(JSON.parse(raw));
    return value === null ? { value: null, status: "corrupt" } : { value, status: "ok" };
  } catch {
    return { value: null, status: "corrupt" };
  }
}

export function writeJson(key: string, value: unknown, area: Area = "local"): boolean {
  try {
    return safeSet(key, JSON.stringify(value), area);
  } catch {
    return false;
  }
}
