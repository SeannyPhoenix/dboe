import type { Record } from "#dboe/record";
import type { DBSchema, Store } from "#idb/types";

const log: Store<Record> = {
  keyPath: ["id", "timestamp"],
  indexes: {
    id: {
      keyPath: "id",
      unique: false,
      multiEntry: false,
    },
  },
  type: {} as Record,
  keytype: ["string", "timestamp"],
} as const;

const live: Store<Record> = {
  keyPath: "id",
  indexes: {
    entity: {
      keyPath: "entity",
      unique: false,
      multiEntry: false,
    },
    relationship: {
      keyPath: "relationship",
      unique: false,
      multiEntry: false,
    },
    data: {
      keyPath: "data",
      unique: false,
      multiEntry: false,
    },
    entityRelationship: {
      keyPath: ["entity", "relationship"],
      unique: false,
      multiEntry: false,
    },
  },
  type: {} as Record,
  keytype: ["string", "timestamp"],
} as const;

export const databaseSchema = {
  log,
  live,
} as const satisfies DBSchema<any>;
