import type { AxiosInstance } from "axios";

interface DroppedRemoval {
  sent: readonly { id: string }[];
  next: readonly { id: string }[];
  ids: Record<string, string>;
  endpoint: (apiId: string) => string; // the item's address on the API
}

// Removes from the copy the items the draft no longer has - orientations or
// categories - and returns the id map without them. Called after every
// question, axis and result section stopped using them: the API refuses to
// remove an item a live question or an axis still uses (409). An item the
// copy has no id for is not on the API, and nothing is removed for it.
export const removeDropped = async (
  http: AxiosInstance,
  { sent, next, ids, endpoint }: DroppedRemoval,
): Promise<Record<string, string>> => {
  const kept = new Set(next.map(({ id }) => id));
  const result = { ...ids };

  for (const { id } of sent) {
    const current = result[id];

    if (kept.has(id) || !current) continue;

    await http.delete(endpoint(current));
    delete result[id];
  }

  return result;
};
