import {
  type BinaryTime,
  binaryTimeFromMsNumber,
  binaryTimeFromString,
  binaryTimeFromUint8array,
  binaryTimeToString,
  binaryTimeToUint8array,
} from "@seannyphoenix/binarytime";

import { type SerDe } from "#dboe/serde";
import { SELF } from "#dboe/uuid";

export const DBOE_CORE_SERDE_BINARY_TIME = "dboe:core:serde:binary-time";
export const dboeCoreSerDeBinarytime = {
  id: "01a262c1-6e7e-7013-88ea-d4e416586223",
  timestamp: binaryTimeFromMsNumber(0x01a262c16e7e),
  entity: "01a262c1-6e7e-7013-88ea-da5baac66d3f",
  relationship: SELF,
  data: DBOE_CORE_SERDE_BINARY_TIME,
};

export const binaryTime: SerDe<BinaryTime> = {
  json: {
    stringify: function (binaryTime) {
      return JSON.stringify(binaryTimeToString(binaryTime));
    },
    parse: (json) => {
      return binaryTimeFromString(JSON.parse(json));
    },
  },
  raw: {
    encode: function (binaryTime) {
      return binaryTimeToUint8array(binaryTime);
    },
    decode: function (raw) {
      return binaryTimeFromUint8array(raw);
    },
  },
};
