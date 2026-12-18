import { DBOEPortalData, initializePortal, startPortal } from "./portal";

export default class DBOEPortalElement extends HTMLElement {
  dboePortalData: DBOEPortalData | null = null;

  constructor() {
    super();
  }

  async connectedCallback() {
    try {
      console.log("Connecting portal element");
      await initializePortal(this);
      console.log("Portal initialized successfully");
      startPortal(this);
    } catch (error) {
      throw new Error("Error connecting portal element", { cause: error });
    }
  }

  disconnectedCallback() {}

  isInitialized() {
    return !!this.dboePortalData && !!this.id;
  }
}
