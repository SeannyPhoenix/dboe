import { BinaryTime, binaryTimeNow, binaryTimeToMsNumber } from "@seannyphoenix/binarytime";
import { v7 } from "uuid";

import { DBOE_CORE_SERDE_BINARY_TIME } from "#dboe/module/core/serde/binaryTime";
import { dboeCoreSerDes } from "#dboe/module/core/serde/index";
import { DBOE_CORE_SERDE_UUID } from "#dboe/module/core/serde/uuid";

export type RawUUID = Uint8Array<ArrayBuffer>;
export type RawBinaryTime = Uint8Array<ArrayBuffer>;
export type RawData = Uint8Array<ArrayBuffer>;

export type RawDBOERecord = {
  id: RawUUID;
  timestamp: RawBinaryTime;
  entity: RawUUID;
  relationship: RawUUID;
  data: RawData;
};

export type RawDBOERecordSet = Array<RawDBOERecord>;

export type UUID = string;
export type DBOERecord<T> = {
  id: UUID;
  timestamp: BinaryTime;
  entity: UUID;
  relationship: UUID;
  data: T;
};

export type DBOERecordSet = Array<DBOERecord<any>>;
export type DBOERecordMap = Record<string, DBOERecord<any>>;

type NewRecordParams<T> = {
  id?: UUID;
  timestamp?: BinaryTime;
  entity?: UUID;
  relationship: UUID;
  data: T;
};

export function newRecord<T>({
  id,
  timestamp,
  entity,
  relationship,
  data,
}: NewRecordParams<T>): DBOERecord<T> {
  const now = binaryTimeNow();
  return {
    id: id ?? v7({ msecs: binaryTimeToMsNumber(now) }),
    timestamp: timestamp ?? now,
    entity: entity ?? v7({ msecs: binaryTimeToMsNumber(now) }),
    relationship,
    data,
  };
}

export function encodeRecord<T>(
  record: DBOERecord<T>,
  encoder: (data: T) => RawData,
): RawDBOERecord {
  const encodeUUID = dboeCoreSerDes[DBOE_CORE_SERDE_UUID].serde.raw.encode;
  const encodeBinaryTime = dboeCoreSerDes[DBOE_CORE_SERDE_BINARY_TIME].serde.raw.encode;

  return {
    id: encodeUUID(record.id),
    timestamp: encodeBinaryTime(record.timestamp),
    entity: encodeUUID(record.entity),
    relationship: encodeUUID(record.relationship),
    data: encoder(record.data),
  };
}

export function decodeRecord<T>(raw: RawDBOERecord, decoder: (data: RawData) => T): DBOERecord<T> {
  const decodeUUID = dboeCoreSerDes[DBOE_CORE_SERDE_UUID].serde.raw.decode;
  const decodeBinaryTime = dboeCoreSerDes[DBOE_CORE_SERDE_BINARY_TIME].serde.raw.decode;

  return {
    id: decodeUUID(raw.id),
    timestamp: decodeBinaryTime(raw.timestamp),
    entity: decodeUUID(raw.entity),
    relationship: decodeUUID(raw.relationship),
    data: decoder(raw.data),
  };
}
