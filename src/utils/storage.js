// localStorage can throw (blocked, private mode, or full).
// These helpers keep that from crashing the app.

export function readItem(key) {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

export function writeItem(key, value) {
  try {
    localStorage.setItem(key, value);
    return true;
  } catch {
    return false;
  }
}