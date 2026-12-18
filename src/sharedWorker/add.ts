import { RawDBOERecord } from "#dboe/record";
import { storeAddNoError } from "#idb/promise";

import { HandlerProps } from "./dboe.shared";

export async function add({ port, data: { records } }: HandlerProps<{ records: RawDBOERecord[] }>) {
  const openRequest = indexedDB.open("dboe");

  openRequest.onsuccess = async function () {
    const db = openRequest.result;
    try {
      const transaction = db.transaction("live", "readwrite");
      const store = transaction.objectStore("live");

      await Promise.all(records.map((record) => storeAddNoError(store, record)));

      port.postMessage({
        success: true,
      });
    } catch (error) {
      port.postMessage({
        success: false,
        data: { message: "Failed to add records", error },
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
