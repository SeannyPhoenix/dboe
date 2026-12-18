import { RawDBOERecord } from "#dboe/record";
import { indexGetAll } from "#idb/promise";

import { Handler } from "./dboe.shared";

export const getEntity: Handler<{ id: string }, void> = ({ port, data }) => {
  const openRequest = indexedDB.open("dboe");

  openRequest.onsuccess = async function () {
    const db = openRequest.result;
    try {
      const records: RawDBOERecord[] = [];
      const transaction = db.transaction("live", "readonly");
      const store = transaction.objectStore("live");
      const entityIndex = store.index("entity");
      const valueIndex = store.index("data");

      const entityRecords = await indexGetAll(entityIndex, data.id);
      records.push(...entityRecords);

      const valueRecords = await indexGetAll(valueIndex, data.id);
      records.push(...valueRecords);

      port.postMessage({
        success: true,
        data: { records },
      });
    } catch (error) {
      port.postMessage({
        success: false,
        data: { message: "Failed to get entity", error },
      });
    } finally {
      db.close();
    }
  };

  openRequest.onerror = function () {
    openRequest.result?.close();
    port.postMessage({
      success: false,
      data: { message: "Failed to open database", error: openRequest.error },
    });
  };
};
