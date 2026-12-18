---
id: 01a20fe7-821b-7623-b7a2-84f019236320
binarytime: 512d.fb24
timestamp: 1795563160091
---

# DBOE Record

## Definition

[[The Database of Everything]] is an atomic knowledge graph of the relationships between various data. It is the collection of one or more entries each of one or more records. Each record has its own uuid, a creation timestamp, the uuid of an entity, a uuid describing its relationship with some data, and the data itself.

Each record can be read as

> This record, recorded at this time, declares that this entity has this relationship with this datum.

The database can be read as

> This collection of record entries, recorded at these times, declare that these entities have these relationships with these data. Furthermore, the most recent timestamp of the entries of a certain record supercedes all previous entries of that record.

## Type

TypeScript

```ts
type UUID = string;
type BinaryTime = Uint8Array<ArrayBuffer>;
type Data = Uint8Array<ArrayBuffer>;

type Record = {
  id: UUID;
  timestamp: BinaryTime;
  entity: UUID;
  relationship: UUID;
  data: Data;
};
```

### Fields

#### `id`

The `id` of record is a UUID of any version. A record `id` may belong to one for more entries.

#### `timestamp`

The `timestamp` of a record is the time that record entry was created. Together with `id` it forms the unique id of the entry.

#### `entity`

The `entity` of a record is a UUID of any version. Its presence alone indicates the existence of the entity. An `entity` UUID may belong to one or more records.

#### `relationship`

The `relationship` of a record is a UUID of any version. It references an entity that describes the relationship of the `entity` to the `data`.

#### `data`

The `data` of a record is unspecified data in bytes. The `relationship` entity should specify a SerDe for interpretation of the data. If it is unspecified, the default SerDe is string.

```
As a special case, the `entity` and `relationship` fields may be set to `00000000-0000-0000-0000-000000000000`, and the `data` set to `null`. This combination indicates that the record has been retracted.
```
