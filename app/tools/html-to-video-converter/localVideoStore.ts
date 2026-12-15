// Lightweight ephemeral cleanup helper.
// Ensures the HTML-to-Video tool leaves zero heavy footprint in website storage
// (localStorage / IndexedDB) even for 5-minute exports.

const LEGACY_DRAFT_KEY = "devntom_html_to_video_draft_v2";
const LEGACY_IDB_NAME = "devntom_html_video_device_store";

/**
 * Purges any legacy draft or cached video blobs previously written under
 * the website origin so the tool keeps website storage completely clean.
 */
export function purgeLegacyToolStorage(): void {
  if (typeof window === "undefined") return;
  try {
    if (window.localStorage.getItem(LEGACY_DRAFT_KEY) !== null) {
      window.localStorage.removeItem(LEGACY_DRAFT_KEY);
    }
  } catch {
    // ignore storage access restrictions
  }
  try {
    if (typeof indexedDB !== "undefined") {
      indexedDB.deleteDatabase(LEGACY_IDB_NAME);
    }
  } catch {
    // ignore IndexedDB restrictions
  }
}
