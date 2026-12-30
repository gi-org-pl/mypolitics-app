import type { HomeEditorPerson } from "@/types/home-editor-example";
import type { Orientation } from "@/types/orientation";

// How many people of the group each orientation has, the largest group
// first, with the length of its bar: the longest one is full. An orientation
// nobody has is left out.
export const getGroupShares = (
  orientations: readonly Orientation[],
  people: readonly HomeEditorPerson[],
) => {
  const counts = orientations
    .map((orientation) => ({
      orientation,
      count: people.filter(
        ({ orientationId }) => orientationId === orientation.id,
      ).length,
    }))
    .filter(({ count }) => count > 0)
    .sort((a, b) => b.count - a.count);
  const longest = counts[0]?.count ?? 0;

  return counts.map((entry) => ({
    ...entry,
    share: Math.round((entry.count / longest) * 100),
  }));
};
