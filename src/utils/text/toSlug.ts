// Turns a text into the slug of an address or an anchor: lowercase ASCII
// words joined by "-". Letters lose their diacritics; the Polish l with
// stroke (U+0142), which Unicode does not decompose, becomes "l". Anything
// that is not a letter or a digit separates words. A text with neither gives
// an empty slug.
export const toSlug = (text: string): string =>
  text
    .replace(/ł/g, "l")
    .replace(/Ł/g, "L")
    .normalize("NFKD")
    .replace(/\p{M}/gu, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
