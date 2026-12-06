// The value with every string that is a key of `ids` replaced by its value,
// at any depth. Ids are UUIDs, so no other text can match one by accident;
// this also reaches an id held in a result module's settings.
export const remapIds = <T>(value: T, ids: Record<string, string>): T => {
  if (typeof value === "string")
    return (Object.hasOwn(ids, value) ? ids[value] : value) as T;

  if (Array.isArray(value))
    return value.map((item: unknown) => remapIds(item, ids)) as T;

  if (typeof value === "object" && value !== null)
    return Object.fromEntries(
      Object.entries(value).map(([key, item]) => [key, remapIds(item, ids)]),
    ) as T;

  return value;
};
