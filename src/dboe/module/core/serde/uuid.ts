import { binaryTimeFromMsNumber } from "@seannyphoenix/binarytime";
import { parse, stringify } from "uuid";

import type { SerDe } from "#dboe/serde";
import { SELF } from "#dboe/uuid";

export const DBOE_CORE_SERDE_UUID = "dboe:core:serde:uuid";
export const dboeCoreSerDeUuid = {
  id: "01a262e0-27e0-7396-8e29-e07a83d362fe",
  timestamp: binaryTimeFromMsNumber(0x01a249cadc25),
  entity: "01a262e0-27e0-7396-8e29-e4895047c65e",
  relationship: SELF,
  data: DBOE_CORE_SERDE_UUID,
};

export const uuid: SerDe<string> = {
  json: JSON,
  raw: {
    encode: function (uuid) {
      return new Uint8Array(parse(uuid));
    },
    decode: function (raw) {
      return stringify(raw);
    },
  },
};
