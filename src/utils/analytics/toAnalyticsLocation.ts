// The address of a page as analytics may see it: no query and no fragment,
// and the identifier of a result replaced by a placeholder - whoever has it
// can read the result. An address that cannot be read, or none, is empty.
export const toAnalyticsLocation = (href: string): string => {
  let url: URL;

  try {
    url = new URL(href);
  } catch {
    return "";
  }

  const path = url.pathname.replace(/^\/results\/[^/]+/, "/results/:resultId");

  return `${url.origin}${path}`;
};
