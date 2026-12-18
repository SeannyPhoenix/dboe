import { base } from "#dboe/base";
import { upgrade } from "#idb/upgrade";

import type { HandlerProps } from "./dboe.shared";
import { putRecords } from "./put";
import { databaseSchema } from "./schema";

export async function start({ port }: HandlerProps<null>) {
  port.postMessage({
    success: true,
    info: "Starting database open request",
  });
  const openRequest = indexedDB.open("dboe", 2);

  openRequest.onupgradeneeded = (event) => {
    const db = openRequest.result;

    try {
      const tx = openRequest.transaction;
      if (!tx) {
        throw new Error("Transaction not available during upgrade");
      }

      upgrade(db, event.oldVersion, event.newVersion ?? 0, databaseSchema, tx);
    } catch (error) {
      port.postMessage({
        success: false,
        data: { message: "Upgrade failed", error },
      });
    } finally {
      db.close();
    }
  };

  openRequest.onsuccess = async () => {
    const db = openRequest.result;

    port.postMessage({
      success: true,
      info: "about to put records",
    });

    await putRecords(db, port, Object.values(base));

    port.postMessage({
      success: true,
      data: { dbVersion: db.version, where: "putRecords completed" },
    });
  };

  openRequest.onerror = () => {
    port.postMessage({
      success: false,
      data: { message: "Failed to open database", error: openRequest.error },
    });
  };
}
