import { LEGACY_QUERY_PARAMS } from "@/constants/query-params";

// The query with the keys of earlier versions given their current names, or
// nothing when it holds none. A key that is already present under its
// current name wins, and the old one is dropped. The order of the keys is
// kept.
export const renameLegacyParams = (
  params: URLSearchParams,
): URLSearchParams | undefined => {
  if (
    ![...params.keys()].some((key) => Object.hasOwn(LEGACY_QUERY_PARAMS, key))
  )
    return undefined;

  const renamed = new URLSearchParams();

  for (const [key, value] of params) {
    const current = Object.hasOwn(LEGACY_QUERY_PARAMS, key)
      ? LEGACY_QUERY_PARAMS[key]
      : undefined;

    if (current === undefined) renamed.append(key, value);
    else if (!params.has(current)) renamed.append(current, value);
  }

  return renamed;
};
