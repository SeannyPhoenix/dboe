import { binaryTimeFromMsNumber } from "@seannyphoenix/binarytime";

import type { SerDe } from "#dboe/serde";
import { SELF } from "#dboe/uuid";

export const DBOE_CORE_SERDE_STRING = "dboe:core:serde:string";
export const dboeCoreSerDeString = {
  id: "01a26225-4b46-709c-9d24-7fbe176d7798",
  timestamp: binaryTimeFromMsNumber(0x01a262254b46),
  entity: "01a26225-4b46-709c-9d24-80d7677dab9c",
  relationship: SELF,
  data: DBOE_CORE_SERDE_STRING,
};

export const string: SerDe<string> = {
  json: JSON,
  raw: {
    encode: function (str) {
      const encoder = new TextEncoder();
      return encoder.encode(str);
    },
    decode: function (raw) {
      const decoder = new TextDecoder();
      return decoder.decode(raw);
    },
  },
};
