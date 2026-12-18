import { binaryTimeFromMsNumber } from "@seannyphoenix/binarytime";

import { DBOERecord } from "#dboe/record";
import { SELF } from "#dboe/uuid";

export const DBOE_SERDE = "dboe:serde";
export const dboeCoreSerde: DBOERecord<string> = {
  id: "01a26225-4b46-709c-9d24-7fbe176d7798",
  timestamp: binaryTimeFromMsNumber(0x01a26221cc09),
  entity: "01a26225-4b46-709c-9d24-80d7677dab9c",
  relationship: SELF,
  data: DBOE_SERDE,
};
