// The address of a page as analytics may see it: no query and no fragment,
// and the identifier of a result replaced by a placeholder - whoever has it
// can read the result - however the path is spelled. An address that
// cannot be read, or none, is empty.
export const toAnalyticsLocation = (href: string): string => {
  let url: URL;

  try {
    url = new URL(href);
  } catch {
    return "";
  }

  let path = url.pathname;

  try {
    path = decodeURIComponent(path);
  } catch {
    // A malformed escape: the path is checked as it is.
  }

  // The router matches without regard to letter case and after decoding,
  // so the check does the same: everything after a results segment goes.
  return `${url.origin}${path.replace(/(^|\/)results\/.+$/i, "$1results/:resultId")}`;
};
