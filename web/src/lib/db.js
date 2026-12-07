// Photos live in the browser's IndexedDB on this device only. Nothing is uploaded.
const DB = 'brainbuddy', STORE = 'photos';
let dbp;
function open() {
  if (!dbp) {
    dbp = new Promise((res, rej) => {
      const r = indexedDB.open(DB, 1);
      r.onupgradeneeded = () => r.result.createObjectStore(STORE);
      r.onsuccess = () => res(r.result);
      r.onerror = () => rej(r.error);
    });
  }
  return dbp;
}
async function tx(mode, fn) {
  const db = await open();
  return new Promise((res, rej) => {
    const t = db.transaction(STORE, mode);
    const req = fn(t.objectStore(STORE));
    t.oncomplete = () => res(req?.result);
    t.onerror = () => rej(t.error);
  });
}
export const putPhoto = (key, dataUrl) => tx('readwrite', (s) => s.put(dataUrl, key));
export const getPhoto = (key) => tx('readonly', (s) => s.get(key));
export const delPhoto = (key) => tx('readwrite', (s) => s.delete(key));
export const allPhotos = () => tx('readonly', (s) => s.getAll());
export async function allPhotoEntries() {
  const db = await open();
  return new Promise((res, rej) => {
    const out = {}, t = db.transaction(STORE, 'readonly'), c = t.objectStore(STORE).openCursor();
    c.onsuccess = () => { const cur = c.result; if (cur) { out[cur.key] = cur.value; cur.continue(); } };
    t.oncomplete = () => res(out);
    t.onerror = () => rej(t.error);
  });
}
export const clearPhotos = () => tx('readwrite', (s) => s.clear());

/** Shrink a picked image to at most 640 px so the device stays fast. */
export function shrink(file, max = 640) {
  return new Promise((res, rej) => {
    const img = new Image();
    img.onload = () => {
      const k = Math.min(1, max / Math.max(img.width, img.height));
      const c = document.createElement('canvas');
      c.width = Math.round(img.width * k);
      c.height = Math.round(img.height * k);
      c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
      URL.revokeObjectURL(img.src);
      res(c.toDataURL('image/jpeg', 0.82));
    };
    img.onerror = rej;
    img.src = URL.createObjectURL(file);
  });
}
