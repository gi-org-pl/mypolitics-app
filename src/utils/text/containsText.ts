import { toSearchText } from "./toSearchText";

// Whether a text contains what is searched for, ignoring letter case,
// diacritics and the space around the search. An empty search is contained in
// every text; a missing text contains only an empty search.
export const containsText = (
  text: string | undefined,
  search: string,
): boolean => toSearchText(text ?? "").includes(toSearchText(search.trim()));
