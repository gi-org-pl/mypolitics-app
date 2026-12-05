// The `schemaVersion` a stored or imported document says it has, as it is -
// whether it is a valid version is the caller's question. Anything that is
// not an object with that field has none.
export const readSchemaVersion = (input: unknown): unknown =>
  typeof input === "object" && input !== null && "schemaVersion" in input
    ? input.schemaVersion
    : undefined;
