import { readAiId } from "./readAiId";

// The new id of an item of a reply: the one `collectAiIds` gave its id, or a
// fresh one for an item nothing can point at.
export const toNewAiId = (
  value: unknown,
  ids: ReadonlyMap<string, string>,
  createId: () => string,
): string => {
  const id = readAiId(value);

  return (id === undefined ? undefined : ids.get(id)) ?? createId();
};
