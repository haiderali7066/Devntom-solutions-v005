import type { CropRect, ExportFormat, FitMode, MotionStyle } from "./htmlVideoEngine";

export type SavedDraftState = {
  version: 1;
  savedAt: number;
  templateId: string;
  uploadedName: string;
  html: string;
  css: string;
  js: string;
  headTags: string;
  bodyClass: string;
  bodyStyle: string;
  formatId: "reels" | "landscape" | "square" | "custom";
  landscapeQuality: "1080p" | "720p";
  customW: number;
  customH: number;
  sourceMode: "auto" | "desktop" | "square" | "reels";
  crop: CropRect;
  lockCropAspect: boolean;
  fitMode: FitMode;
  fps: number;
  duration: number;
  bitrateMbps: number;
  exportFormat: ExportFormat;
  bgColor: string;
  paddingPx: number;
  motion: MotionStyle;
  audioEnabled?: boolean;
};

export type StoredDeviceVideo = {
  id: string;
  createdAt: number;
  fileName: string;
  title: string;
  width: number;
  height: number;
  durationSec: number;
  fps: number;
  ext: string;
  mimeLabel: string;
  sizeBytes: number;
  videoBlob: Blob;
  posterDataUrl: string;
  projectSnapshot: {
    html: string;
    css: string;
    js: string;
    headTags: string;
    bodyClass: string;
    bodyStyle: string;
    bgColor: string;
    duration: number;
    formatId: "reels" | "landscape" | "square" | "custom";
    crop: CropRect;
    audioEnabled?: boolean;
  };
};

const DRAFT_STORAGE_KEY = "devntom_html_to_video_draft_v2";
const IDB_NAME = "devntom_html_video_device_store";
const IDB_VERSION = 1;
const IDB_STORE = "exports";
const MAX_LOCAL_EXPORTS = 12;

export function loadWorkspaceDraft(): SavedDraftState | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(DRAFT_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<SavedDraftState>;
    if (parsed.version !== 1 || typeof parsed.html !== "string") return null;
    return parsed as SavedDraftState;
  } catch {
    return null;
  }
}

export function saveWorkspaceDraft(draft: SavedDraftState): boolean {
  if (typeof window === "undefined") return false;
  try {
    window.localStorage.setItem(DRAFT_STORAGE_KEY, JSON.stringify(draft));
    return true;
  } catch {
    return false;
  }
}

export function clearWorkspaceDraft(): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(DRAFT_STORAGE_KEY);
  } catch {
    // ignore storage errors
  }
}

function openVideoDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === "undefined") {
      reject(new Error("IndexedDB unavailable"));
      return;
    }
    const req = indexedDB.open(IDB_NAME, IDB_VERSION);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(IDB_STORE)) {
        const store = db.createObjectStore(IDB_STORE, { keyPath: "id" });
        store.createIndex("createdAt", "createdAt", { unique: false });
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error ?? new Error("Failed to open device storage"));
  });
}

export async function listDeviceExports(): Promise<StoredDeviceVideo[]> {
  try {
    const db = await openVideoDb();
    return await new Promise((resolve) => {
      const tx = db.transaction(IDB_STORE, "readonly");
      const store = tx.objectStore(IDB_STORE);
      const req = store.getAll();
      req.onsuccess = () => {
        const rows = Array.isArray(req.result) ? (req.result as StoredDeviceVideo[]) : [];
        rows.sort((a, b) => b.createdAt - a.createdAt);
        resolve(rows);
      };
      req.onerror = () => resolve([]);
      tx.oncomplete = () => db.close();
    });
  } catch {
    return [];
  }
}

export async function saveExportToDevice(item: StoredDeviceVideo): Promise<void> {
  try {
    const db = await openVideoDb();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(IDB_STORE, "readwrite");
      const store = tx.objectStore(IDB_STORE);
      store.put(item);
      tx.oncomplete = () => {
        db.close();
        resolve();
      };
      tx.onerror = () => {
        db.close();
        reject(tx.error ?? new Error("Save failed"));
      };
    });

    // Trim older exports beyond MAX_LOCAL_EXPORTS so browser quota stays healthy
    const existing = await listDeviceExports();
    if (existing.length > MAX_LOCAL_EXPORTS) {
      const stale = existing.slice(MAX_LOCAL_EXPORTS);
      for (const old of stale) {
        await deleteDeviceExport(old.id);
      }
    }
  } catch {
    // Graceful no-op when storage is restricted (e.g. private browsing quota 0)
  }
}

export async function deleteDeviceExport(id: string): Promise<void> {
  try {
    const db = await openVideoDb();
    await new Promise<void>((resolve) => {
      const tx = db.transaction(IDB_STORE, "readwrite");
      tx.objectStore(IDB_STORE).delete(id);
      tx.oncomplete = () => {
        db.close();
        resolve();
      };
      tx.onerror = () => {
        db.close();
        resolve();
      };
    });
  } catch {
    // ignore
  }
}

export async function clearAllDeviceExports(): Promise<void> {
  try {
    const db = await openVideoDb();
    await new Promise<void>((resolve) => {
      const tx = db.transaction(IDB_STORE, "readwrite");
      tx.objectStore(IDB_STORE).clear();
      tx.oncomplete = () => {
        db.close();
        resolve();
      };
      tx.onerror = () => {
        db.close();
        resolve();
      };
    });
  } catch {
    // ignore
  }
}
