/**
 * LocalStorage + IndexedDB Storage Manager
 * Handles: test progress, results, preferences
 */

const STORAGE_KEY = "mbti_adaptive";

class StorageManager {
  constructor() {
    this._db = null;
    this._initIDB();
  }

  // ─── LocalStorage (sync, fast) ────────────────────────────────────────────

  saveProgress(data) {
    try {
      localStorage.setItem(`${STORAGE_KEY}_progress`, JSON.stringify(data));
    } catch (e) {
      console.warn("LocalStorage write failed:", e);
    }
  }

  loadProgress() {
    try {
      const raw = localStorage.getItem(`${STORAGE_KEY}_progress`);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  }

  clearProgress() {
    localStorage.removeItem(`${STORAGE_KEY}_progress`);
  }

  saveResult(result) {
    try {
      const results = this.getAllResults();
      results.unshift({ ...result, timestamp: Date.now() });
      // Keep only last 10 results
      localStorage.setItem(`${STORAGE_KEY}_results`, JSON.stringify(results.slice(0, 10)));
    } catch (e) {
      console.warn("Failed to save result:", e);
    }
  }

  getAllResults() {
    try {
      const raw = localStorage.getItem(`${STORAGE_KEY}_results`);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }

  getLatestResult() {
    const results = this.getAllResults();
    return results.length ? results[0] : null;
  }

  savePreference(key, value) {
    try {
      const prefs = this.getPreferences();
      prefs[key] = value;
      localStorage.setItem(`${STORAGE_KEY}_prefs`, JSON.stringify(prefs));
    } catch (e) {}
  }

  getPreferences() {
    try {
      const raw = localStorage.getItem(`${STORAGE_KEY}_prefs`);
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  }

  // ─── IndexedDB (async, large payloads) ───────────────────────────────────

  _initIDB() {
    if (!window.indexedDB) return;
    const req = indexedDB.open("mbti_adaptive_db", 1);
    req.onupgradeneeded = (e) => {
      const db = e.target.result;
      if (!db.objectStoreNames.contains("sessions")) {
        db.createObjectStore("sessions", { keyPath: "id", autoIncrement: true });
      }
    };
    req.onsuccess = (e) => { this._db = e.target.result; };
    req.onerror = () => { console.warn("IndexedDB unavailable"); };
  }

  saveSessionIDB(sessionData) {
    return new Promise((resolve, reject) => {
      if (!this._db) { resolve(false); return; }
      const tx = this._db.transaction("sessions", "readwrite");
      const store = tx.objectStore("sessions");
      const req = store.add({ ...sessionData, timestamp: Date.now() });
      req.onsuccess = () => resolve(true);
      req.onerror = () => reject(req.error);
    });
  }
}

export default StorageManager;
