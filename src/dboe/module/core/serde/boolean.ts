import { binaryTimeFromMsNumber } from "@seannyphoenix/binarytime";

import { type SerDe } from "#dboe/serde";
import { SELF } from "#dboe/uuid";

export const DBOE_CORE_SERDE_BOOLEAN = "dboe:core:serde:boolean";
export const dboeCoreSerDeBoolean = {
  id: "01a262e2-b4de-763f-ac72-9318f01cc660",
  timestamp: binaryTimeFromMsNumber(0x01a262e2b4de),
  entity: "01a262e2-b4de-763f-ac72-967aaf00b4e3",
  relationship: SELF,
  data: DBOE_CORE_SERDE_BOOLEAN,
};

export const bool: SerDe<boolean> = {
  json: JSON,
  raw: {
    encode: function (data) {
      return new Uint8Array([data ? 1 : 0]);
    },
    decode: function (raw) {
      return raw[0] === 1;
    },
  },
};
