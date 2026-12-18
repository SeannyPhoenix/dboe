import { RawDBOERecord } from "#dboe/record";
import { storeAddNoError, storeGet, storePut } from "#idb/promise";

import { HandlerProps } from "./dboe.shared";

export async function put({ port, data: { records } }: HandlerProps<{ records: RawDBOERecord[] }>) {
  const openRequest = indexedDB.open("dboe");

  openRequest.onsuccess = async function () {
    const db = openRequest.result;
    try {
      await putRecords(db, port, records);
    } catch (error) {
      port.postMessage({
        success: false,
        data: { message: "Failed to put records", error },
      });
    } finally {
      db.close();
    }
  };

  openRequest.onerror = function () {
    port.postMessage({
      success: false,
      data: { message: "Failed to open database", error: openRequest.error },
    });
  };
}

async function storePutLatest(store: IDBObjectStore, record: RawDBOERecord): Promise<IDBValidKey> {
  const existing = await storeGet<RawDBOERecord>(store, record.id);
  if (existing && indexedDB.cmp(existing.timestamp, record.timestamp) > 0) {
    return existing.id; // stored version is newer; keep it
  }
  return storePut(store, record);
}

export async function putRecords(db: IDBDatabase, port: MessagePort, records: RawDBOERecord[]) {
  const transaction = db.transaction(["live", "log"], "readwrite");
  const liveStore = transaction.objectStore("live");
  const logStore = transaction.objectStore("log");

  await Promise.all([
    ...records.map((record) => storePutLatest(liveStore, record)),
    ...records.map((record) => storeAddNoError(logStore, record)),
  ]);

  transaction.oncomplete = () => {
    port.postMessage({
      success: true,
    });
  };
  transaction.onerror = () => {
    const { error } = transaction;
    port.postMessage({
      success: false,
      data: { message: "Failed to put records", error },
    });
  };
}
