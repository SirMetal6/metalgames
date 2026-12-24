// localStorage può mancare (navigazione privata) o contenere dati rovinati:
// in quel caso si continua in memoria.
const PREFIX = 'metalgames:';
const memory = new Map();

export function load(key, fallback, valid = () => true) {
  try {
    const raw = localStorage.getItem(PREFIX + key);
    const value = raw === null ? memory.get(key) : JSON.parse(raw);
    return value !== undefined && value !== null && valid(value) ? value : fallback;
  } catch {
    return memory.has(key) ? memory.get(key) : fallback;
  }
}

export function save(key, value) {
  memory.set(key, value);
  try { localStorage.setItem(PREFIX + key, JSON.stringify(value)); } catch { /* resta in memoria */ }
}

export function drop(key) {
  memory.delete(key);
  try { localStorage.removeItem(PREFIX + key); } catch { /* niente da togliere */ }
}

export const isStrings = v => Array.isArray(v) && v.every(x => typeof x === 'string');
