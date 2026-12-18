import { storeCount } from "#idb/promise";

import { Handler } from "./dboe.shared";

export const countLive: Handler<null, void> = ({ port }) => {
  const openRequest = indexedDB.open("dboe");

  openRequest.onsuccess = async function () {
    const db = openRequest.result;
    try {
      const transaction = db.transaction("live", "readonly");
      const store = transaction.objectStore("live");
      const count = await storeCount(store);

      port.postMessage({
        success: true,
        data: { count },
      });
    } catch (error) {
      port.postMessage({
        success: false,
        data: { message: "Failed to count live records", error },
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
};
