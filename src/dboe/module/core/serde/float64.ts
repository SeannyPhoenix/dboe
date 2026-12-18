import { binaryTimeFromMsNumber } from "@seannyphoenix/binarytime";

import { type SerDe } from "#dboe/serde";
import { SELF } from "#dboe/uuid";

export const DBOE_CORE_SERDE_FLOAT64 = "dboe:core:serde:float64";
export const dboeCoreSerDeFloat64 = {
  id: "01a262df-5d79-737c-9380-1ab9e612740d",
  timestamp: binaryTimeFromMsNumber(0x01a262df5d79),
  entity: "01a262df-5d79-737c-9380-1e1793877c5e",
  relationship: SELF,
  data: DBOE_CORE_SERDE_FLOAT64,
};

export const num: SerDe<number> = {
  json: JSON,
  raw: {
    encode: function (data) {
      const buffer = new ArrayBuffer(8);
      new DataView(buffer).setFloat64(0, data, false);
      return new Uint8Array(buffer);
    },
    decode: function (raw) {
      const buffer = raw.buffer.slice(raw.byteOffset, raw.byteOffset + raw.byteLength);
      return new DataView(buffer).getFloat64(0, false);
    },
  },
};
