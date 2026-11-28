---
id: 01a21ea4-efdb-744a-8b22-5f5820e15657
binarytime: 5130.d7de
timestamp: 1795810455515
---

# DBOE SerDe

## Definition

`SerDe` is short for serialization/deserialization. Since data in [[The Database of Everything]] is stored in raw bytes, there must be methods to translate the raw byte array to the appropriate form.

Many SerDe pairs with be for standard types, like integers and strings. Others will be custom, like UUID, JSON, or other specialized data.

## Examples

| Bytes                                                                                              | SerDe                  | Result                                 |
| -------------------------------------------------------------------------------------------------- | ---------------------- | -------------------------------------- |
| `[0x01]`                                                                                           | unsigned 8-bit integer | `1`                                    |
| `[0x48, 0x65, 0x6c, 0x6c, 0x6f, 0x21]`                                                             | string                 | `Hello!`                               |
| `[0x40, 0x5e, 0xdd, 0x2f, 0x1a, 0x9f, 0xbe, 0x77]`                                                 | 64-bit float           | `123.456`                              |
| `[0x01, 0xa2, 0x1e, 0xa4, 0xef, 0xdb, 0x74, 0x4a, 0x8b, 0x22, 0x5f, 0x58, 0x20, 0xe1, 0x56, 0x57]` | UUID                   | `01a21ea4-efdb-744a-8b22-5f5820e15657` |
