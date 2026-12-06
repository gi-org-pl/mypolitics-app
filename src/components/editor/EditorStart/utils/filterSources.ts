import type { StartSource } from "../EditorStart.types";

// The sources whose title holds the searched text, in any letter case; all
// of them while nothing is searched.
export const filterSources = (
  sources: readonly StartSource[],
  query: string,
): StartSource[] => {
  const needle = query.trim().toLocaleLowerCase();

  return sources.filter(({ title }) =>
    title.toLocaleLowerCase().includes(needle),
  );
};
