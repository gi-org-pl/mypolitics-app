// A text as it is compared with a search: without diacritics, the stroked l
// included, and in lower case.
export const toSearchText = (text: string): string =>
  text
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .replace(/ł/g, "l")
    .replace(/Ł/g, "L")
    .toLocaleLowerCase();
