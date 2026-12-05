// The element the hash of the address names, if there is one. A hash that
// cannot be decoded names no element.
export const getHashTarget = (): HTMLElement | null => {
  const { hash } = window.location;

  if (hash.length < 2) return null;

  try {
    return document.getElementById(decodeURIComponent(hash.slice(1)));
  } catch {
    return null;
  }
};
