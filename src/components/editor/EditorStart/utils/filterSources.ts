import { containsText } from "@/utils/text/containsText";

import type { StartSource } from "../EditorStart.types";

// The sources whose title contains the search; all of them while nothing is
// searched.
export const filterSources = (
  sources: readonly StartSource[],
  query: string,
): StartSource[] => sources.filter(({ title }) => containsText(title, query));
