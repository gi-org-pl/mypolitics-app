// The paths with an identifier in them, and what analytics sees in their
// place: whoever has the identifier of a result can read the result, a
// session's becomes that of its result, and the one of a draft, an account or
// a quiz under review points at a person's work. The router matches without
// regard to letter case, so these do the same, and everything after the
// segment goes - only the page that tries a draft out keeps its ending.
const PRIVATE_PATHS: readonly (readonly [RegExp, string])[] = [
  [/(^|\/)results\/.+$/i, "$1results/:resultId"],
  [/(^|\/)surveys\/+([^/]+)\/+[^/].*$/i, "$1surveys/$2/:sessionId"],
  [/(^|\/)editor\/(?!new\/?$).+?(\/try)?\/?$/i, "$1editor/:draftId$2"],
  [/(^|\/)admin\/+accounts\/.+$/i, "$1admin/accounts/:accountId"],
  [/(^|\/)admin\/+quizzes\/.+$/i, "$1admin/quizzes/:surveyId"],
];

// The address of a page as analytics may see it: no query and no fragment,
// and a private identifier replaced by a placeholder, however the path is
// spelled. An address that cannot be read, or none, is empty.
export const toAnalyticsLocation = (href: string): string => {
  let url: URL;

  try {
    url = new URL(href);
  } catch {
    return "";
  }

  let path = url.pathname;

  // The router matches after decoding, so the check does the same.
  try {
    path = decodeURIComponent(path);
  } catch {
    // A malformed escape: the path is checked as it is.
  }

  for (const [pattern, placeholder] of PRIVATE_PATHS) {
    path = path.replace(pattern, placeholder);
  }

  return `${url.origin}${path}`;
};
