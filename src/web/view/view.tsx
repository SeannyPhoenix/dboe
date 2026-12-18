import { binaryTimeNow, binaryTimeToString } from "@seannyphoenix/binarytime";
import { v7 as uuidV7, validate } from "uuid";

import { base, DBOE_LINK_INSTANCEOF, DBOE_PORTAL_VIEW } from "#dboe/base";
import { DBOERecordSet, RawDBOERecordSet } from "#dboe/record";

import { APIRequestH } from "../../sharedWorker/dboe.shared";
import { debugError, debugLog } from "../logging/log";
import DBOEPortalElement from "../portal/DBOEPortalElement";
import DBOEViewElement from "./DBOEViewElement";

export type DBOEViewData = {
  element: DBOEViewElement;
  records: DBOERecordSet;
};

const VIEW_PORTAL_ERROR = new Error("View element must be attached to a portal");

export function initializeView(viewElement: DBOEViewElement) {
  console.log({ id: viewElement.id, valid: validate(viewElement.id) });
  if (!validate(viewElement.id)) {
    console.log("Invalid view ID, generating new view record");
    try {
      const { records, viewId } = newViewRecordSet();
      viewElement.id = viewId;
      viewElement.dboeViewData = {
        element: viewElement,
        records,
      };
      console.log(`Generated view record with ID: ${viewId}`);
    } catch (error) {
      console.error("Failed to generate view record:", error);
      throw error;
    }
  }
  debugLog(`Initializing view with ID ${viewElement.id}`);

  const portalElement = viewElement.parentElement;
  if (!(portalElement instanceof DBOEPortalElement) || !portalElement.isInitialized()) {
    viewElement.remove();
    debugError(VIEW_PORTAL_ERROR.message);
    throw VIEW_PORTAL_ERROR;
  }

  const { port1: localPort, port2: remotePort } = new MessageChannel();

  const workerPort = portalElement.dboePortalData!.sharedWorker.port;
  localPort.onmessage = (event: MessageEvent<{ success: boolean; data: { records: RawDBOERecordSet, count: number } }>) => {
    const { success, data: { records, count } } = event.data;
    if (success) {
      console.log({ records, count, actual: records.length });
      const output = JSON.stringify(records, (key, value) => {
        if (key === "timestamp") {
          return binaryTimeToString(value);
        }
        return value;
      }, 2);
      portalElement.appendChild(<pre>{output}</pre>);
    } else {
      console.error("Error:", records);
    }
  };

  // const getEntityRequest: APIRequestH = { name: "getEntity", data: { id: viewElement.id } };
  const getEntityRequest: APIRequestH = { name: "getAll", data: null };
  workerPort.postMessage(getEntityRequest, [remotePort]);

  portalElement.dboePortalData?.views.push(viewElement.dboeViewData!);
}

function newViewRecordSet(): { records: DBOERecordSet; viewId: string } {
  const viewId = uuidV7();
  const records: DBOERecordSet = [
    {
      id: uuidV7(),
      timestamp: binaryTimeNow(),
      entity: viewId,
      relationship: "",
      data: "",
    },
  ];

  return {
    records,
    viewId,
  };
}
