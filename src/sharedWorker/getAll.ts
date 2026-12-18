import { RawDBOERecordSet } from "#dboe/record";
import { storeGetAll } from "#idb/promise";

import { HandlerProps } from "./dboe.shared";

export function getAll({ port }: HandlerProps<null>) {
  const openRequest = indexedDB.open("dboe");

  openRequest.onsuccess = async function () {
    const db = openRequest.result;
    try {
      const transaction = db.transaction("live", "readonly");
      const store = transaction.objectStore("live");
      const records: RawDBOERecordSet = await storeGetAll(store);

      port.postMessage({
        success: true,
        data: { records, count: records.length },
      });
    } catch (error) {
      port.postMessage({
        success: false,
        data: { message: "Failed to get all records", error },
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
