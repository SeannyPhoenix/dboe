import { v7 as uuidV7, validate } from "uuid";

import type { APIRequestH } from "../../sharedWorker/dboe.shared";
import { debugError, debugLog } from "../logging/log";
import { initInputController, type InputController } from "../ui/ui";
import { DBOEViewData } from "../view/view";
import DBOEPortalElement from "./DBOEPortalElement";

export type DBOEPortalData = {
  sharedWorker: SharedWorker;
  element: DBOEPortalElement;
  inputControl: InputController;
  views: DBOEViewData[];
};

const SINGLETON_PORTAL_ERROR = new Error("Only one portal may exist in the DOM at a time");

export async function initializePortal(portalElement: DBOEPortalElement) {
  const portals = document.getElementsByTagName("dboe-portal");
  if (portals.length > 1) {
    portalElement.remove();
    debugError(SINGLETON_PORTAL_ERROR.message);
    throw SINGLETON_PORTAL_ERROR;
  }

  if (!validate(portalElement.id)) {
    portalElement.id = uuidV7();
  }
  debugLog(`Initializing portal with ID ${portalElement.id}`);

  portalElement.setAttribute("tabindex", "0"); // Make element focusable

  const sharedWorkerPromise = initSharedWorker();
  const inputControlPromise = initInputController(portalElement);

  try {
    await Promise.all([sharedWorkerPromise, inputControlPromise]);
    const sharedWorker = await sharedWorkerPromise;
    if (!sharedWorker) {
      console.error("Failed to initialize shared worker");
      return;
    }
    const inputControl = await inputControlPromise;

    if (sharedWorker && inputControl) {
      const portalData: DBOEPortalData = {
        sharedWorker,
        element: portalElement,
        inputControl,
        views: [],
      };
      portalElement.dboePortalData = portalData;
    }
  } catch (error) {
    console.error("Error initializing portal:", error);
  }
}

async function initSharedWorker() {
  console.log("Initializing shared worker");
  const worker = new SharedWorker("dboe.shared.js", { type: "module" });
  const { port: workerPort } = worker;

  workerPort.onmessage = (event) => {
    console.log("Message from worker port:", event.data);
  };

  try {
    console.log("Initializing database");
    const { port1: localPort, port2: remotePort } = new MessageChannel();
    const promise = Promise.withResolvers();

    localPort.onmessage = (event) => {
      console.log("Message from local port:", event.data);
      const { data } = event;
      if (data.error) {
        promise.reject(data.error);
      } else {
        promise.resolve(data);
      }
    };
    localPort.onmessageerror = (event) => {
      promise.reject(event);
    };

    remotePort.onmessage = (event) => {
      console.log("Message from remote port:", event.data);
      const { data } = event;
      if (data.error) {
        promise.reject(data.error);
      } else {
        if ("info" in data) {
          console.log("Info from worker:", data.info);
        } else {
          promise.resolve(data);
        }
      }
    };

    const initRequest: APIRequestH = { name: "start", data: null };
    workerPort.postMessage(initRequest, [remotePort]);
    await promise.promise;

    return worker;
  } catch (error) {
    console.error("Failed to initialize database:", error);
    return null;
  }
}

export function startPortal(portalElement: DBOEPortalElement) {
  if (!portalElement.isInitialized()) {
    throw new Error("Portal element is not initialized");
  }

  const currentView = getCurrentView() || "";
  const view = <dboe-view id={currentView}></dboe-view>;
  console.log("Appending view with ID:", currentView);
  portalElement.appendChild(view);

  console.log("Portal started with ID:", portalElement.id);
}

function getCurrentView(): string | undefined {
  // the view ID is a UUID directly after the slash after the domain name in the URL
  // Example: https://thedatabaseofeverything.com/01a248ab-c6fa-735e-8b76-d5b4cfb6038b
  const path = window.location.pathname;
  const [_, id] = path.split("/");
  if (validate(id)) {
    return id;
  }
  return undefined;
}
