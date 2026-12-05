import type { MetaDescriptor } from "react-router";

import { toMetaKey } from "./toMetaKey";

// Head tags on top of others: every tag of `base` that `own` does not set
// itself (the same title, `name`, `property` or link `rel`), then the tags of
// `own`. A tag with no key is always kept.
export const mergeMeta = (
  base: readonly MetaDescriptor[],
  own: readonly MetaDescriptor[],
): MetaDescriptor[] => {
  const ownKeys = new Set(own.map(toMetaKey));

  return [
    ...base.filter((descriptor) => {
      const key = toMetaKey(descriptor);

      return key === undefined || !ownKeys.has(key);
    }),
    ...own,
  ];
};
