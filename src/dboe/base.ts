import { DBOE_SERDE } from "./module/core/serde/core";
import { DBOE_CORE_SERDE_STRING } from "./module/core/serde/string";
import { DBOE_CORE_SERDE_UUID } from "./module/core/serde/uuid";
import { DBOERecordMap, newRecord } from "./record";
import { SELF } from "./uuid";

export const DBOE_PORTAL_VIEW = "dboe:portal:view";
export const DBOE_LINK_INSTANCEOF = "dboe:link:instanceof";

export const base: DBOERecordMap = {} as const;

const recordSerde = newRecord({
  relationship: SELF,
  data: DBOE_SERDE,
});
const recordSerdeString = newRecord({
  relationship: SELF,
  data: DBOE_CORE_SERDE_STRING,
});
const recordNameSerde = newRecord({
  relationship: recordSerde.entity,
  data: recordSerdeString.entity,
});
const recordNameName = newRecord({
  entity: recordNameSerde.entity,
  relationship: recordNameSerde.entity,
  data: "Name",
});
const recordSerdeUUID = newRecord({
  relationship: SELF,
  data: DBOE_CORE_SERDE_UUID,
});
const recordExtendsName = newRecord({
  relationship: recordNameName.entity,
  data: "Extends",
});
const recordExtendsExtends = newRecord({
  entity: recordExtendsName.entity,
  relationship: recordExtendsName.entity,
  data: recordSerdeUUID.entity,
});
const recordSerdeEntityReference = newRecord({
  relationship: recordSerde.entity,
  data: recordSerdeUUID.entity,
});
const recordSerdeEntityReferenceName = newRecord({
  entity: recordSerdeEntityReference.entity,
  relationship: recordNameName.entity,
  data: "Entity Reference",
});
const recordInstanceOfSerde = newRecord({
  relationship: recordSerde.entity,
  data: recordSerdeUUID.entity,
});
const recordInstanceOfName = newRecord({
  entity: recordInstanceOfSerde.entity,
  relationship: recordNameName.entity,
  data: "Instance Of",
});

const records = [
  recordSerde,
  recordSerdeString,
  recordNameSerde,
  recordNameName,
  recordSerdeUUID,
  recordInstanceOfSerde,
  recordExtendsName,
  recordExtendsExtends,
  recordInstanceOfName,
  recordSerdeEntityReference,
  recordSerdeEntityReferenceName,
];
