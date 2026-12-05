// Whether the build is to be kept out of search engines, from the value the
// build was given in VITE_NOINDEX. Unset, blank, "false" or "0" leave the
// site indexable, as production is; any other value turns the noindex on,
// so a mistyped value errs on the side of staying out of the index.
export const isNoIndexBuild = (value?: string | null): boolean => {
  const normalized = (value ?? "").trim().toLowerCase();

  return normalized !== "" && normalized !== "false" && normalized !== "0";
};
