import { DBOERecord } from "#dboe/record";
import { type SerDe } from "#dboe/serde";

import { binaryTime, DBOE_CORE_SERDE_BINARY_TIME, dboeCoreSerDeBinarytime } from "./binaryTime";
import { bool, DBOE_CORE_SERDE_BOOLEAN, dboeCoreSerDeBoolean } from "./boolean";
import { num, DBOE_CORE_SERDE_FLOAT64, dboeCoreSerDeFloat64 } from "./float64";
import { string, DBOE_CORE_SERDE_STRING, dboeCoreSerDeString } from "./string";
import { uuid, DBOE_CORE_SERDE_UUID, dboeCoreSerDeUuid } from "./uuid";

type SerDeLookup = Record<string, { serde: SerDe<any>; record: DBOERecord<any> }>;

export const dboeCoreSerDes = {
  [DBOE_CORE_SERDE_BINARY_TIME]: { serde: binaryTime, record: dboeCoreSerDeBinarytime },
  [DBOE_CORE_SERDE_BOOLEAN]: { serde: bool, record: dboeCoreSerDeBoolean },
  [DBOE_CORE_SERDE_FLOAT64]: { serde: num, record: dboeCoreSerDeFloat64 },
  [DBOE_CORE_SERDE_STRING]: { serde: string, record: dboeCoreSerDeString },
  [DBOE_CORE_SERDE_UUID]: { serde: uuid, record: dboeCoreSerDeUuid },
} as const satisfies SerDeLookup;

export { DBOE_SERDE as DBOE_CORE_SERDE, dboeCoreSerde } from "./core";
