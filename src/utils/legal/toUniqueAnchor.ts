const FALLBACK_ANCHOR = "section";

// The anchor of a heading: its slug, or "section" for a heading with no
// letters or digits, with "-2", "-3"... when the document already uses it.
// The anchor is added to `used`.
export const toUniqueAnchor = (slug: string, used: Set<string>): string => {
  const base = slug || FALLBACK_ANCHOR;
  let anchor = base;

  for (let index = 2; used.has(anchor); index++) {
    anchor = `${base}-${index}`;
  }

  used.add(anchor);

  return anchor;
};
